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
    const normalizedCode = this.normalizeLookupCode(code);

    return this.prisma.artwork.findFirst({
      where: {
        OR: [
          { qrCode: code },
          { qrCode: normalizedCode },
          { id: code },
          { id: normalizedCode },
        ],
      },
    });
  }

  async search(query?: string, category?: string) {
    const dbResults = await this.prisma.artwork.findMany({
      where: {
        AND: [
          query
            ? {
                OR: [
                  { title: { contains: query, mode: 'insensitive' } },
                  { description: { contains: query, mode: 'insensitive' } },
                  { medium: { contains: query, mode: 'insensitive' } },
                  { year: { contains: query, mode: 'insensitive' } },
                  {
                    artist: {
                      name: { contains: query, mode: 'insensitive' },
                    },
                  },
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

    if (!query || dbResults.length > 0) {
      return dbResults;
    }

    const normalizedQuery = this.normalizeSearchText(query);
    const queryWords = normalizedQuery
      .split(/\s+/)
      .filter((word) => word.length >= 2);

    const artworks = await this.prisma.artwork.findMany({
      include: {
        artist: true,
      },
      orderBy: {
        title: 'asc',
      },
    });

    return artworks
      .filter((artwork) => {
        const searchable = this.normalizeSearchText(
          [
            artwork.title,
            artwork.artist?.name,
            artwork.description,
            artwork.medium,
            artwork.year,
          ]
            .filter(Boolean)
            .join(' '),
        );

        return queryWords.every((word) => searchable.includes(word));
      })
      .map(({ artist, ...artwork }) => artwork);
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

  private normalizeSearchText(value: string) {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  private normalizeLookupCode(code: string) {
    const trimmedCode = code.trim();
    const legacyCodeMap: Record<string, string> = {
      '1919': 'ART-EM-THUY',
      '1943': 'ART-THIEU-NU-BEN-HOA-HUE',
      '1970': 'ART-VUON-XUAN',
    };

    return legacyCodeMap[trimmedCode] ?? trimmedCode;
  }
}
