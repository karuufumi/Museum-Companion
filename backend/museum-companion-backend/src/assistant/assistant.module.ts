// src/assistant/assistant.module.ts
import { Module } from '@nestjs/common';

import {
  AssistantController,
  PublicAssistantController,
} from './assistant.controller';
import { AssistantService } from './assistant.service';

@Module({
  controllers: [AssistantController, PublicAssistantController],
  providers: [AssistantService],
})
export class AssistantModule {}
