// src/museum/services/tours.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ToursService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const tours = await this.prisma.tour.findMany({
      include: {
        artworks: {
          include: {
            artwork: {
              select: { id: true },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
      },
      orderBy: {
        title: 'asc',
      },
    });

    return tours.map((tour) => ({
      id: tour.id,
      title: tour.title,
      description: tour.description,
      coverImageUrl: tour.coverImageUrl,
      durationMinutes: tour.durationMinutes,
      difficulty: tour.difficulty,
      artworkIds: tour.artworks.map((link) => link.artwork.id),
    }));
  }

  async findById(id: string) {
    const tour = await this.prisma.tour.findUnique({
      where: { id },
      include: {
        artworks: {
          include: {
            artwork: {
              select: { id: true },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    if (!tour) return null;

    return {
      id: tour.id,
      title: tour.title,
      description: tour.description,
      coverImageUrl: tour.coverImageUrl,
      durationMinutes: tour.durationMinutes,
      difficulty: tour.difficulty,
      artworkIds: tour.artworks.map((link) => link.artwork.id),
    };
  }
}
