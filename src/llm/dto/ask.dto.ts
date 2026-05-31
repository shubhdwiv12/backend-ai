import { IsInt, IsNumber, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class AskRequestDTO {
  @IsString()
  @MinLength(1, { message: 'Message cannot be empty' })
  message!: string;

  @IsString()
  @IsOptional()
  systemPrompt?: string;

  @IsInt()
  @Min(1)
  @Max(8192)
  @IsOptional()
  maxTokens?: number;

  @IsNumber()
  @Min(0)
  @Max(2)
  @IsOptional()
  temperature?: number;
}

export class AskResponseDto {
  reply!: string;
  model!: string;
  stopReason!: string;
  usage!: {
    inputTokens: number;
    outputTokens: number;
  };
}
