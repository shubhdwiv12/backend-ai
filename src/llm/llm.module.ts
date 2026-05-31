import { Module } from "@nestjs/common";
import { ANTHROPIC_CLIENT, LLMGateway } from "./llm.gateway";
import { ConfigService } from "@nestjs/config";
import { config } from "node_modules/zod/v4/core";
import { Env } from "src/config/env.schema";
import Anthropic from "@anthropic-ai/sdk";
import { LlmController } from "./llm.controller";
import { LlmService } from "./llm.service";



@Module({
    controllers:[LlmController],
    providers:[ LLMGateway,{
        provide:ANTHROPIC_CLIENT,
        inject:[ConfigService],
        useFactory:(config:ConfigService<Env, true>)=>{
            return new Anthropic({
                apiKey:config.get('ANTHROPIC_API_KEY'),
                maxRetries:2,
                timeout:60_000
            })
        }
    }, LlmService],
    exports:[LlmService]
})
export class LlmModule{

}
