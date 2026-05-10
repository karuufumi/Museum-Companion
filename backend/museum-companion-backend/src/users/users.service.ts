import { Injectable, NotFoundException } from '@nestjs/common';
import type { DecodedIdToken } from 'firebase-admin/auth';

import { PrismaService } from '../common/prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getMe(firebaseUser: DecodedIdToken) {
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

  async updateMe(firebaseUser: DecodedIdToken, dto: UpdateUserDto) {
    const user = await this.getMe(firebaseUser);

    return this.prisma.user.update({
      where: { id: user.id },
      data: {
        displayName: dto.displayName ?? undefined,
        avatarUrl: dto.avatarUrl ?? undefined,
      },
    });
  }

  async addScore(firebaseUser: DecodedIdToken, amount: number) {
    const user = await this.getMe(firebaseUser);

    return this.prisma.user.update({
      where: { id: user.id },
      data: {
        score: {
          increment: amount,
        },
      },
    });
  }

  async getSavedArtworks(firebaseUser: DecodedIdToken) {
    const user = await this.getMe(firebaseUser);

    const saved = await this.prisma.savedArtwork.findMany({
      where: { userId: user.id },
      include: { artwork: true },
      orderBy: { createdAt: 'desc' },
    });

    return saved.map((item) => item.artwork);
  }

  async saveArtwork(firebaseUser: DecodedIdToken, artworkId: string) {
    const user = await this.getMe(firebaseUser);

    const artwork = await this.prisma.artwork.findUnique({
      where: { id: artworkId },
    });

    if (!artwork) {
      throw new NotFoundException('Artwork not found.');
    }

    await this.prisma.savedArtwork.upsert({
      where: {
        userId_artworkId: {
          userId: user.id,
          artworkId,
        },
      },
      update: {},
      create: {
        userId: user.id,
        artworkId,
      },
    });

    return this.getSavedArtworks(firebaseUser);
  }

  async removeSavedArtwork(firebaseUser: DecodedIdToken, artworkId: string) {
    const user = await this.getMe(firebaseUser);

    await this.prisma.savedArtwork.deleteMany({
      where: {
        userId: user.id,
        artworkId,
      },
    });

    return this.getSavedArtworks(firebaseUser);
  }

  async getSavedTours(firebaseUser: DecodedIdToken) {
    const user = await this.getMe(firebaseUser);

    const saved = await this.prisma.savedTour.findMany({
      where: { userId: user.id },
      include: {
        tour: {
          include: {
            artworks: {
              include: {
                artwork: {
                  select: { id: true },
                },
              },
              orderBy: { order: 'asc' },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return saved.map((item) => ({
      id: item.tour.id,
      title: item.tour.title,
      description: item.tour.description,
      coverImageUrl: item.tour.coverImageUrl,
      durationMinutes: item.tour.durationMinutes,
      difficulty: item.tour.difficulty,
      artworkIds: item.tour.artworks.map((link) => link.artwork.id),
    }));
  }

  async saveTour(firebaseUser: DecodedIdToken, tourId: string) {
    const user = await this.getMe(firebaseUser);

    const tour = await this.prisma.tour.findUnique({
      where: { id: tourId },
    });

    if (!tour) {
      throw new NotFoundException('Tour not found.');
    }

    await this.prisma.savedTour.upsert({
      where: {
        userId_tourId: {
          userId: user.id,
          tourId,
        },
      },
      update: {},
      create: {
        userId: user.id,
        tourId,
      },
    });

    return this.getSavedTours(firebaseUser);
  }

  async removeSavedTour(firebaseUser: DecodedIdToken, tourId: string) {
    const user = await this.getMe(firebaseUser);

    await this.prisma.savedTour.deleteMany({
      where: {
        userId: user.id,
        tourId,
      },
    });

    return this.getSavedTours(firebaseUser);
  }
}
