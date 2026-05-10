// src/assistant/dto/send-assistant-message.dto.ts
export class SendAssistantMessageDto {
  text: string;
  conversationId?: string | null;
}
