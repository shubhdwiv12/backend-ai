

export interface  LLMCompleteInput{
   userMessage:string;
   systemPrompt?:string;
   maxTokens?:number;
   temperature?:number;
}

export interface LlmUsage {
  inputTokens: number;
  outputTokens: number;
}


export interface LlmCompleteOutput {
  content: string; 
  model: string;
  stopReason: string;
  usage: LlmUsage;
}