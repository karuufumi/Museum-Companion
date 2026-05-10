// src/assistant/assistant.service.ts
import { Injectable } from '@nestjs/common';
import type { DecodedIdToken } from 'firebase-admin/auth';

import { PrismaService } from '../common/prisma/prisma.service';
import { JourneyPreferencesDto } from './dto/journey-preferences.dto';

@Injectable()
export class AssistantService {
  constructor(private readonly prisma: PrismaService) {}

  async sendMessage(
    firebaseUser: DecodedIdToken,
    message: string,
    conversationId?: string,
  ) {
    const user = await this.prisma.user.findUnique({
      where: {
        firebaseUid: firebaseUser.uid,
      },
    });

    if (!user) {
      throw new Error('User not found.');
    }

    let conversation;

    if (conversationId) {
      conversation = await this.prisma.assistantConversation.findUnique({
        where: {
          id: conversationId,
        },
      });
    }

    if (!conversation) {
      conversation =
        await this.prisma.assistantConversation.create({
          data: {
            id: crypto.randomUUID(),
            userId: user.id,
            title: message.slice(0, 40),
          },
        });
    }

    await this.prisma.assistantMessage.create({
      data: {
        id: crypto.randomUUID(),
        conversationId: conversation.id,
        role: 'user',
        content: message,
      },
    });

    const mockReply =
      `I can help you explore artworks, tours, and museum rooms. ` +
      `You asked: "${message}"`;

    const assistantMessage =
      await this.prisma.assistantMessage.create({
        data: {
          id: crypto.randomUUID(),
          conversationId: conversation.id,
          role: 'assistant',
          content: mockReply,
        },
      });

    return {
      conversationId: conversation.id,
      message: assistantMessage,
    };
  }

  async generateJourney(
  firebaseUser: DecodedIdToken,
  preferences: JourneyPreferencesDto,
) {
    const availableMinutes = preferences.availableMinutes ?? 30;

    const artworks = await this.prisma.artwork.findMany({
      where: {
        OR: [
          {
            medium: {
              contains: preferences.preferredThemes?.[0] ?? '',
              mode: 'insensitive',
            },
          },
          {
            description: {
              contains: preferences.preferredThemes?.[0] ?? '',
              mode: 'insensitive',
            },
          },
        ],
      },
      take: availableMinutes <= 20 ? 3 : 5,
      orderBy: {
        title: 'asc',
      },
    });

    const fallbackArtworks =
      artworks.length > 0
        ? artworks
        : await this.prisma.artwork.findMany({
            take: availableMinutes <= 20 ? 3 : 5,
            orderBy: {
              title: 'asc',
            },
          });

    const roomIds = [
      ...new Set(
        fallbackArtworks
          .map((artwork) => artwork.roomId)
          .filter((id): id is string => Boolean(id)),
      ),
    ];

    return {
      id: crypto.randomUUID(),
      title: 'Smart Museum Journey',
      description:
        'A simple personalized route based on your available time and preferred themes.',
      estimatedDurationMinutes: availableMinutes,
      roomIds,
      artworkIds: fallbackArtworks.map((artwork) => artwork.id),
    };
  }
  async getConversations(firebaseUser: DecodedIdToken) {
    const user = await this.prisma.user.findUnique({
      where: {
        firebaseUid: firebaseUser.uid,
      },
    });

    if (!user) {
      return [];
    }

    return this.prisma.assistantConversation.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }

  async getConversationMessages(
    firebaseUser: DecodedIdToken,
    conversationId: string,
  ) {
    const user = await this.prisma.user.findUnique({
      where: {
        firebaseUid: firebaseUser.uid,
      },
    });

    if (!user) {
      return [];
    }

    const conversation =
      await this.prisma.assistantConversation.findFirst({
        where: {
          id: conversationId,
          userId: user.id,
        },
        include: {
          messages: {
            orderBy: {
              createdAt: 'asc',
            },
          },
        },
      });

    return conversation;
  }
}
