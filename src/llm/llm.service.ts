import { Injectable } from '@nestjs/common';
import { LLMGateway } from './llm.gateway';
import type { LLMCompleteInput, LlmCompleteOutput } from './types/llm.types';


@Injectable()
export class LlmService {
  constructor(private readonly gateway: LLMGateway) {}

  async complete(input: LLMCompleteInput): Promise<LlmCompleteOutput> {
    return this.gateway.complete(input);
  }
}