import Anthropic from '@anthropic-ai/sdk';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Env } from 'src/config/env.schema';
import { LLMCompleteInput, LlmCompleteOutput } from './types/llm.types';
import { PinoLogger } from 'nestjs-pino';

export const ANTHROPIC_CLIENT = Symbol('ANTHROPIC_CLIENT');

@Injectable()
export class LLMGateway {
  constructor(
    @Inject(ANTHROPIC_CLIENT) private readonly anthropic: Anthropic,
    private readonly config: ConfigService<Env, true>,
    private readonly logger: PinoLogger,
  ) {
     this.logger.setContext(LLMGateway.name);
  }

  async complete(input: LLMCompleteInput): Promise<LlmCompleteOutput> {
    const model = this.config.get('ANTHROPIC_MODEL', { infer: true });
    const startedAt= Date.now();
    this.logger.debug(
      {
        model,
        hasSystemPrompt: !!input.systemPrompt,
        userMessageLength: input.userMessage.length,
        maxTokens: input.maxTokens ?? 1024,
        temperature: input.temperature ?? 0.7,
      },
      'Anthropic API call starting',
    );

    try {
       const response = await this.anthropic.messages.create({
      model,
      max_tokens: input.maxTokens ?? 1024,
      temperature: input.temperature ?? 0.7,
      system: input.systemPrompt,
      messages: [{ role: 'user', content: input.userMessage }],
    });

    const textBlock = response.content.find((b) => b.type === 'text');
    const content =
      textBlock && textBlock.type === 'text' ? textBlock.text : '';

    const output= {
      content,
      model: response.model,
      stopReason: response.stop_reason ?? 'unknown',
      usage: {
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      },
    }
      this.logger.info(
      {
        model: response.model,
        latencyMs: Date.now() - startedAt,
        inputTokens: output.usage.inputTokens,
        outputTokens: output.usage.outputTokens,
        totalTokens: output.usage.inputTokens + output.usage.outputTokens,
        stopReason: output.stopReason,
      },
      'Anthropic API call complete',
    );
    return output ; 
    } catch (error) {
        this.logger.error(
        {
          error,
          model,
          latencyMs: Date.now() - startedAt,
        },
        'Anthropic API call failed',
      );
      throw error;
    }
  }
}
