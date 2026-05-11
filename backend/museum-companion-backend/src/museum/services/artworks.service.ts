// src/museum/services/artworks.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ArtworksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.artwork.findMany({
      orderBy: {
        title: 'asc',
      },
    });
  }

  async findById(id: string) {
    return this.prisma.artwork.findUnique({
      where: { id },
    });
  }

  async findByCode(code: string) {
    return this.prisma.artwork.findUnique({
      where: { qrCode: code },
    });
  }

  async search(query?: string, category?: string) {
    return this.prisma.artwork.findMany({
      where: {
        AND: [
          query
            ? {
                OR: [
                  { title: { contains: query, mode: 'insensitive' } },
                  { description: { contains: query, mode: 'insensitive' } },
                  { medium: { contains: query, mode: 'insensitive' } },
                  { year: { contains: query, mode: 'insensitive' } },
                ],
              }
            : {},
          category
            ? {
                OR: [
                  { medium: { contains: category, mode: 'insensitive' } },
                  { description: { contains: category, mode: 'insensitive' } },
                ],
              }
            : {},
        ],
      },
      orderBy: {
        title: 'asc',
      },
    });
  }

  async findRecommended(limit = 5) {
    const take = Number.isFinite(limit) ? Math.max(1, Math.min(limit, 20)) : 5;

    return this.prisma.artwork.findMany({
      take,
      orderBy: {
        title: 'asc',
      },
    });
  }
}
