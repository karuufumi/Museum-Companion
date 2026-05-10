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
import { ChatRequestDto } from './dto/chat-request.dto';

@UseGuards(FirebaseAuthGuard)
@Controller('assistant')
export class AssistantController {
  constructor(
    private readonly assistantService: AssistantService,
  ) {}

  @Post('chat')
  sendMessage(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Body() dto: ChatRequestDto,
  ) {
    return this.assistantService.sendMessage(
      firebaseUser,
      dto.message,
      dto.conversationId,
    );
  }

  @Get('conversations')
  getConversations(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
  ) {
    return this.assistantService.getConversations(
      firebaseUser,
    );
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
}
