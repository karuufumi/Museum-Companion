// src/assistant/assistant.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import type { DecodedIdToken } from 'firebase-admin/auth';

import { PrismaService } from '../common/prisma/prisma.service';
import { JourneyPreferencesDto } from './dto/journey-preferences.dto';

@Injectable()
export class AssistantService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly publicFirebaseUser: DecodedIdToken = {
    uid: 'public-assistant-guest',
  } as DecodedIdToken;

  private getOrCreateUser(firebaseUser: DecodedIdToken) {
    return this.prisma.user.upsert({
      where: {
        firebaseUid: firebaseUser.uid,
      },
      update: {
        email: firebaseUser.email ?? undefined,
        displayName: firebaseUser.name ?? undefined,
        avatarUrl: firebaseUser.picture ?? undefined,
      },
      create: {
        id: `user-${firebaseUser.uid}`,
        firebaseUid: firebaseUser.uid,
        displayName: firebaseUser.name ?? 'Museum Visitor',
        email: firebaseUser.email ?? null,
        avatarUrl: firebaseUser.picture ?? null,
        level: 1,
        score: 0,
      },
    });
  }

  async sendMessage(
    firebaseUser: DecodedIdToken,
    message: string,
    conversationId?: string,
  ) {
    return this.sendMessageForUser(firebaseUser, message, conversationId);
  }

  async sendPublicMessage(message: string, conversationId?: string) {
    return this.sendMessageForUser(
      this.publicFirebaseUser,
      message,
      conversationId,
    );
  }

  private async sendMessageForUser(
    firebaseUser: DecodedIdToken,
    message: string,
    conversationId?: string,
  ) {
    const user = await this.getOrCreateUser(firebaseUser);

    let conversation;

    if (conversationId) {
      conversation = await this.prisma.assistantConversation.findFirst({
        where: {
          id: conversationId,
          userId: user.id,
        },
      });
    }

    if (!conversation) {
      conversation = await this.prisma.assistantConversation.create({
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

    const assistantReply = await this.createAssistantReply(message);

    const assistantMessage = await this.prisma.assistantMessage.create({
      data: {
        id: crypto.randomUUID(),
        conversationId: conversation.id,
        role: 'assistant',
        content: assistantReply,
      },
    });

    return {
      conversationId: conversation.id,
      message: assistantMessage,
    };
  }

  private async createAssistantReply(message: string) {
    const normalizedMessage = this.normalizeSearchText(message);

    const queryWords = normalizedMessage
      .split(/\s+/)
      .filter((word) => word.length >= 4)
      .filter(
        (word) =>
          ![
            'where',
            'what',
            'which',
            'work',
            'artwork',
            'room',
            'route',
          ].includes(word),
      );

    const artworks = await this.prisma.artwork.findMany({
      include: {
        artist: true,
        room: true,
      },
      take: 100,
      orderBy: {
        title: 'asc',
      },
    });

    const matchedArtwork = artworks.find((artwork) => {
      const searchable = this.normalizeSearchText(
        [
          artwork.title,
          artwork.artist?.name,
          artwork.medium,
          artwork.description,
        ]
          .filter(Boolean)
          .join(' '),
      );

      return queryWords.some((word) => searchable.includes(word));
    });

    if (matchedArtwork) {
      const artist = matchedArtwork.artist?.name;
      const room = matchedArtwork.room;

      const location = room
        ? `${room.title}, ${room.building}, Floor ${room.floor}`
        : 'the collection galleries';

      return [
        `${matchedArtwork.title}${artist ? ` by ${artist}` : ''} is located in ${location}.`,
        'I can also help you plan a route there from your current room.',
      ].join(' ');
    }

    const room = await this.prisma.museumRoom.findFirst({
      where: {
        OR: [
          {
            title: {
              contains: message,
              mode: 'insensitive',
            },
          },
          {
            roomNumber: {
              contains: message,
              mode: 'insensitive',
            },
          },
        ],
      },
    });

    if (room) {
      return `${room.title} is Room ${room.roomNumber} in ${room.building}, Floor ${room.floor}.`;
    }

    return this.createNotFoundReply(message);
  }

  private createNotFoundReply(message: string) {
    return [
      `I'm afraid I couldn't find "${message}" in our museum database.`,
      'It may not be available in our museum collection yet.',
      'You can try asking about another artwork, artist, room, tour, or route.',
    ].join(' ');
  }

  private normalizeSearchText(value: string) {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  async generateJourney(
    firebaseUser: DecodedIdToken,
    preferences: JourneyPreferencesDto,
  ) {
    return this.generateJourneyForUser(firebaseUser, preferences);
  }

  async generatePublicJourney(preferences: JourneyPreferencesDto) {
    return this.generateJourneyForUser(
      this.publicFirebaseUser,
      preferences,
    );
  }

  private async generateJourneyForUser(
    firebaseUser: DecodedIdToken,
    preferences: JourneyPreferencesDto,
  ) {
    await this.getOrCreateUser(firebaseUser);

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
    return this.getConversationsForUser(firebaseUser);
  }

  async getPublicConversations() {
    return this.getConversationsForUser(this.publicFirebaseUser);
  }

  private async getConversationsForUser(firebaseUser: DecodedIdToken) {
    const user = await this.getOrCreateUser(firebaseUser);

    return this.prisma.assistantConversation.findMany({
      where: {
        userId: user.id,
      },
      include: {
        messages: {
          orderBy: {
            createdAt: 'asc',
          },
        },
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
    return this.getConversationMessagesForUser(
      firebaseUser,
      conversationId,
    );
  }

  async getPublicConversationMessages(conversationId: string) {
    return this.getConversationMessagesForUser(
      this.publicFirebaseUser,
      conversationId,
    );
  }

  private async getConversationMessagesForUser(
    firebaseUser: DecodedIdToken,
    conversationId: string,
  ) {
    const user = await this.getOrCreateUser(firebaseUser);

    const conversation = await this.prisma.assistantConversation.findFirst({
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

    if (!conversation) {
      throw new NotFoundException('Conversation not found.');
    }

    return conversation;
  }
}