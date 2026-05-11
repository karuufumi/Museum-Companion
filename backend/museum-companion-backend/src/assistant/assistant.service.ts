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
    const intent = this.detectIntent(normalizedMessage);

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

    const scoredArtworks = artworks
      .map((artwork) => {
        const originalScore = this.calculateOriginalKeywordScore(
          normalizedMessage,
          queryWords,
          artwork,
        );

        const extendedScore = this.calculateExtendedArtworkScore(
          normalizedMessage,
          queryWords,
          artwork,
        );

        return {
          artwork,
          score: Math.max(originalScore, extendedScore),
        };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    const matchedArtwork = scoredArtworks[0]?.artwork;
    const bestScore = scoredArtworks[0]?.score ?? 0;

    if (matchedArtwork && bestScore >= 0.1) {
      return this.createArtworkAnswer(matchedArtwork, intent, scoredArtworks);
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
          {
            description: {
              contains: message,
              mode: 'insensitive',
            },
          },
        ],
      },
    });

    if (room) {
      return `${room.title} is Room ${room.roomNumber} in ${room.building}, Floor ${room.floor}. ${
        room.description ?? ''
      }`.trim();
    }

    if (intent === 'recommendation') {
      return this.createNoRecommendationReply(message);
    }

    return this.createNotFoundReply(message);
  }

  private calculateOriginalKeywordScore(
    normalizedMessage: string,
    queryWords: string[],
    artwork: any,
  ) {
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

    const matched = queryWords.some((word) => searchable.includes(word));

    return matched ? 0.2 : 0;
  }

  private calculateExtendedArtworkScore(
    normalizedMessage: string,
    queryWords: string[],
    artwork: any,
  ) {
    const title = this.normalizeSearchText(artwork.title ?? '');
    const artist = this.normalizeSearchText(artwork.artist?.name ?? '');
    const medium = this.normalizeSearchText(artwork.medium ?? '');
    const period = this.normalizeSearchText(artwork.period ?? '');
    const description = this.normalizeSearchText(artwork.description ?? '');
    const roomTitle = this.normalizeSearchText(artwork.room?.title ?? '');

    let score = 0;

    if (title && normalizedMessage.includes(title)) score += 1.0;
    if (artist && normalizedMessage.includes(artist)) score += 0.8;
    if (medium && normalizedMessage.includes(medium)) score += 0.5;
    if (period && normalizedMessage.includes(period)) score += 0.4;
    if (roomTitle && normalizedMessage.includes(roomTitle)) score += 0.3;

    for (const word of queryWords) {
      if (title.includes(word)) score += 0.35;
      else if (artist.includes(word)) score += 0.3;
      else if (medium.includes(word)) score += 0.2;
      else if (period.includes(word)) score += 0.2;
      else if (roomTitle.includes(word)) score += 0.15;
      else if (description.includes(word)) score += 0.1;
    }

    return Math.min(score, 1);
  }

  private detectIntent(normalizedMessage: string) {
    if (
      normalizedMessage.includes('recommend') ||
      normalizedMessage.includes('suggest') ||
      normalizedMessage.includes('similar') ||
      normalizedMessage.includes('what should i see') ||
      normalizedMessage.includes('next')
    ) {
      return 'recommendation';
    }

    if (
      normalizedMessage.includes('where') ||
      normalizedMessage.includes('located') ||
      normalizedMessage.includes('find') ||
      normalizedMessage.includes('room') ||
      normalizedMessage.includes('route')
    ) {
      return 'location';
    }

    if (
      normalizedMessage.includes('who') ||
      normalizedMessage.includes('artist') ||
      normalizedMessage.includes('painted') ||
      normalizedMessage.includes('created')
    ) {
      return 'artist';
    }

    if (
      normalizedMessage.includes('tell me') ||
      normalizedMessage.includes('explain') ||
      normalizedMessage.includes('about') ||
      normalizedMessage.includes('meaning')
    ) {
      return 'description';
    }

    return 'general';
  }

  private createArtworkAnswer(
    artwork: any,
    intent: string,
    scoredArtworks: { artwork: any; score: number }[],
  ) {
    const artist = artwork.artist?.name;
    const room = artwork.room;

    const location = room
      ? `${room.title}, ${room.building}, Floor ${room.floor}`
      : 'the collection galleries';

    const similarArtworks = scoredArtworks
      .filter((item) => item.artwork.id !== artwork.id)
      .slice(0, 2)
      .map((item) => item.artwork.title);

    if (intent === 'location') {
      return [
        `${artwork.title}${artist ? ` by ${artist}` : ''} is located in ${location}.`,
        'I can also help you plan a route there from your current room.',
      ].join(' ');
    }

    if (intent === 'artist') {
      return artist
        ? `${artwork.title} was created by ${artist}. ${
            artwork.description ?? ''
          }`.trim()
        : `${artwork.title} does not currently have artist information in our database.`;
    }

    if (intent === 'recommendation') {
      if (similarArtworks.length === 0) {
        return this.createNoRecommendationReply(artwork.title);
      }

      return [
        `Based on ${artwork.title}, I recommend looking at ${similarArtworks.join(
          ' and ',
        )}.`,
        'These works appear relevant based on shared artist, medium, period, room, or description keywords.',
      ].join(' ');
    }

    return [
      `${artwork.title}${artist ? ` by ${artist}` : ''} is part of our museum collection.`,
      artwork.description ?? '',
      `You can find it in ${location}.`,
      similarArtworks.length > 0
        ? `You may also like ${similarArtworks.join(' and ')}.`
        : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  private createNotFoundReply(message: string) {
    return [
      `I'm afraid I couldn't find "${message}" in our museum database.`,
      'It may not be available in our museum collection yet.',
      'You can try asking about another artwork, artist, room, tour, or route.',
    ].join(' ');
  }

  private createNoRecommendationReply(message: string) {
    return [
      `I'm afraid I couldn't generate a confident recommendation for "${message}" from the current museum data.`,
      'This may be because the artwork, artist, or theme is not available in our collection yet.',
      'Try asking about a specific artwork, artist, material, period, or room.',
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

    if (!conversation) {
      throw new NotFoundException('Conversation not found.');
    }

    return conversation;
  }
}