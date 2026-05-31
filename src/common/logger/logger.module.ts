import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { Env } from 'src/config/env.schema';

@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        pinoHttp: {
          level: config.get('LOG_LEVEL', { infer: true }),
          genReqId: (req) =>
            (req.headers['x-request-id'] as string) ?? randomUUID(),
          customProps: () => ({ service: 'agentic-platform' }),
          // Pretty-print in development, JSON in production
          transport:
            config.get('NODE_ENV', { infer: true }) === 'development'
              ? {
                  target: 'pino-pretty',
                  options: {
                    singleLine: true,
                    colorize: true,
                    translateTime: 'SYS:HH:MM:ss.l',
                    ignore: 'pid,hostname,req,res,responseTime',
                    messageFormat: '{msg} {req.method} {req.url}',
                  },
                }
              : undefined,
          // Redact sensitive headers
          redact: ['req.headers.authorization', 'req.headers["x-api-key"]'],
        },
      }),
    }),
  ],
})
export class LoggerModule {}
