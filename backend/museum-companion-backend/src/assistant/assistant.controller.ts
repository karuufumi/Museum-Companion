// src/assistant/assistant.controller.ts
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import type { DecodedIdToken } from 'firebase-admin/auth';

import { FirebaseAuthGuard } from '../common/auth/firebase-auth.guard';
import { CurrentFirebaseUser } from '../common/auth/current-firebase-user.decorator';

import { AssistantService } from './assistant.service';
import { SendAssistantMessageDto } from './dto/send-assistant-message.dto';
import { JourneyPreferencesDto } from './dto/journey-preferences.dto';

@UseGuards(FirebaseAuthGuard)
@Controller('assistant')
export class AssistantController {
  constructor(private readonly assistantService: AssistantService) {}

  @Post('messages')
  sendMessage(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Body() dto: SendAssistantMessageDto,
  ) {
    return this.assistantService.sendMessage(
      firebaseUser,
      dto.text,
      dto.conversationId ?? undefined,
    );
  }

  @Get('conversations')
  getConversations(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
  ) {
    return this.assistantService.getConversations(firebaseUser);
  }

  @Get('conversations/:id')
  getConversation(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Param('id') id: string,
  ) {
    return this.assistantService.getConversationMessages(
      firebaseUser,
      id,
    );
  }
  @Post('journeys')
generateJourney(
  @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
  @Body() dto: JourneyPreferencesDto,
) {
  return this.assistantService.generateJourney(firebaseUser, dto);
}
}