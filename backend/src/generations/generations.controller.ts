import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { GenerationsService } from './generations.service';
import { GenerateTextDto } from './dto/generate-text.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('generations')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('generations')
export class GenerationsController {
  constructor(private readonly generationsService: GenerationsService) {}

  @Post('text')
  @ApiOperation({ summary: 'Generate text content' })
  @ApiResponse({ status: 201, description: 'Content generated successfully.' })
  async generateText(@Body() generateTextDto: GenerateTextDto, @Request() req) {
    return this.generationsService.generateText(generateTextDto, req.user);
  }

  @Get()
  @ApiOperation({ summary: 'Get generation history' })
  @ApiResponse({ status: 200, description: 'Return generation history.' })
  async getHistory(@Request() req) {
    return this.generationsService.findAllByUser(req.user);
  }
}
