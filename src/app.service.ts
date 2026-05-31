import { Injectable } from '@nestjs/common';
import Anthropic from '@anthropic-ai/sdk'
import { ConfigService } from '@nestjs/config';
import { Env } from './config/env.schema';
@Injectable()
export class AppService {
  private readonly client: Anthropic;
  private readonly model: string;
  constructor(private readonly config: ConfigService<Env, true>){
    this.client= new Anthropic({
      apiKey: this.config.get('ANTHROPIC_API_KEY')
    });
    this.model= this.config.get('ANTHROPIC_MODEL')
  }
  async ask(userMessage:any): Promise<string>{
    const response = await this.client.messages.create({
      messages: [{ role: 'user', content: userMessage }],
      model: this.model,
      max_tokens:1024,
    })
    const block = response.content[0];
    return block.type==='text'? block.text:"";
  }
}
