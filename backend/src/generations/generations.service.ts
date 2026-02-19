import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GenerateTextDto } from './dto/generate-text.dto';
import { Generation } from './generation.entity';
import { User } from '../users/user.entity';

@Injectable()
export class GenerationsService {
  private openai: OpenAI;
  private anthropic: Anthropic;

  constructor(
    private configService: ConfigService,
    @InjectRepository(Generation)
    private generationsRepository: Repository<Generation>,
  ) {
    const openaiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (openaiKey) {
        this.openai = new OpenAI({ apiKey: openaiKey });
    }

    const anthropicKey = this.configService.get<string>('ANTHROPIC_API_KEY');
    if (anthropicKey) {
        this.anthropic = new Anthropic({ apiKey: anthropicKey });
    }
  }

  async generateText(generateTextDto: GenerateTextDto, user: User) {
    const { prompt, model = 'gpt-4', temperature = 0.7 } = generateTextDto;

    // Create generation record
    const generation = this.generationsRepository.create({
      userId: user.id,
      modelType: model,
      parameters: { temperature },
      prompt: prompt,
      status: 'processing',
    });
    await this.generationsRepository.save(generation);

    try {
      let result;
      if (model.startsWith('gpt')) {
        result = await this.generateWithOpenAI(prompt, model, temperature);
      } else if (model.startsWith('claude')) {
        result = await this.generateWithClaude(prompt, model, temperature);
      } else {
        throw new Error('Unsupported model');
      }

      // Update generation record with result
      generation.status = 'completed';
      generation.result = result.content;
      generation.completedAt = new Date();
      await this.generationsRepository.save(generation);

      return result;
    } catch (error) {
      console.error('Generation failed:', error);
      
      // Update generation record with error
      generation.status = 'failed';
      await this.generationsRepository.save(generation);
      
      throw new InternalServerErrorException('Failed to generate content: ' + error.message);
    }
  }

  async findAllByUser(user: User) {
    return this.generationsRepository.find({
      where: { userId: user.id },
      order: { createdAt: 'DESC' },
    });
  }

  private async generateWithOpenAI(prompt: string, model: string, temperature: number) {
    if (!this.openai) {
        throw new Error('OpenAI API key not configured');
    }
    const response = await this.openai.chat.completions.create({
      model: model,
      messages: [{ role: 'user', content: prompt }],
      temperature: temperature,
    });
    return {
      content: response.choices[0].message.content,
      model: model,
      provider: 'openai',
    };
  }

  private async generateWithClaude(prompt: string, model: string, temperature: number) {
    if (!this.anthropic) {
        throw new Error('Anthropic API key not configured');
    }
    const response = await this.anthropic.messages.create({
      model: model,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
      temperature: temperature,
    });
    
    // Check if content is an array and find the text block
    if (Array.isArray(response.content)) {
        const textBlock = response.content.find(block => block.type === 'text');
        // Type guard to access .text property
        if (textBlock && 'text' in textBlock) {
             return {
                content: textBlock.text,
                model: model,
                provider: 'anthropic',
            };
        }
    }
    
    return {
        content: '',
        model: model,
        provider: 'anthropic',
    };
  }
}
