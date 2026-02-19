import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsNumber } from 'class-validator';

export class GenerateTextDto {
  @ApiProperty({ example: 'Write a creative story about a robot.' })
  @IsNotEmpty()
  @IsString()
  prompt: string;

  @ApiProperty({ example: 'gpt-4', required: false })
  @IsOptional()
  @IsString()
  model?: string;

  @ApiProperty({ example: 0.7, required: false })
  @IsOptional()
  @IsNumber()
  temperature?: number;
}
