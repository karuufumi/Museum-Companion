// src/recommender/recommender.module.ts
import { Module } from '@nestjs/common';
import { RecommenderController } from './recommender.controller';
import { RecommenderService } from './recommender.service';
import { ChromaService } from './chroma.service';
import { GeminiService } from './gemini.service';

@Module({
  controllers: [RecommenderController],
  providers: [RecommenderService, ChromaService, GeminiService],
})
export class RecommenderModule {}
