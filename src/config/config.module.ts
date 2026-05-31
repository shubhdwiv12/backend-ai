import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule, ConfigService } from '@nestjs/config';
import { envSchema, Env } from './env.schema';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validate: (rawEnv) => {
        const parsed = envSchema.safeParse(rawEnv);
        if (!parsed.success) {
          const errors = parsed.error.issues
            .map((e) => `  - ${e.path.join('.')}: ${e.message}`)
            .join('\n');
          throw new Error(`Environment validation failed:\n${errors}`);
        }
        return parsed.data;
      },
    }),
  ],
  exports: [NestConfigModule],
})
export class ConfigModule {}

// Typed ConfigService for the rest of the app
export type TypedConfigService = ConfigService<Env, true>;