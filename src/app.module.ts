import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoggerModule } from './common/logger/logger.module';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './config/env.schema';
import { LlmModule } from './llm/llm.module';

@Module({
  imports: [   ConfigModule.forRoot({
      isGlobal: true,
      validate: (config) => envSchema.parse(config),
    }), LoggerModule, LlmModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
