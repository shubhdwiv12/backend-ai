import { Body, Controller, Post } from '@nestjs/common';
import { LlmService } from './llm.service';
import { AskRequestDTO, AskResponseDto } from './dto/ask.dto';

@Controller('llm')
export class LlmController {
  constructor(private readonly llmService: LlmService) {}

  @Post('ask')
  async ask(@Body() dto: AskRequestDTO): Promise<AskResponseDto> {
    const result = await this.llmService.complete({
      userMessage: dto.message,
      systemPrompt: dto.systemPrompt,
      maxTokens: dto.maxTokens,
      temperature: dto.temperature,
    });

    return {
      reply: result.content,
      model: result.model,
      stopReason: result.stopReason,
      usage: result.usage,
    };
  }
}