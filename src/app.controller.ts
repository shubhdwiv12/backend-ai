import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly config:ConfigService) {}

  @Get()
  getHello(): string {
    const model= this.config.get('FOO')
    return `Hello ${model}`;
  }
  @Post('ask')
  async ask(@Body() body:{message:string}): Promise<{reply:string}>{
    const reply= await this.appService.ask(body.message);
    return {reply};
  }
}
