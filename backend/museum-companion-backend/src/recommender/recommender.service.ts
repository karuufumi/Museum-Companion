// src/recommender/recommender.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { ChromaService } from './chroma.service';
import { GeminiService } from './gemini.service';
import { RecommendArtworksDto } from './dto/recommend-artworks.dto';

@Injectable()
export class RecommenderService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly chroma: ChromaService,
    private readonly gemini: GeminiService,
  ) {}

  private buildArtworkDocument(artwork: any) {
    return [
      artwork.title,
      artwork.year,
      artwork.medium,
      artwork.description,
      artwork.artist?.name,
      artwork.collection?.title,
      artwork.room?.title,
    ]
      .filter(Boolean)
      .join('\n');
  }

  async indexArtworks() {
    const artworks = await this.prisma.artwork.findMany({
      include: {
        artist: true,
        collection: true,
        room: true,
      },
    });

    for (const artwork of artworks) {
      await this.chroma.upsertArtwork(
        artwork.id,
        this.buildArtworkDocument(artwork),
        {
          artworkId: artwork.id,
          title: artwork.title,
          artistId: artwork.artistId ?? '',
          roomId: artwork.roomId ?? '',
          collectionId: artwork.collectionId ?? '',
          medium: artwork.medium ?? '',
        },
      );
    }

    return {
      indexed: artworks.length,
    };
  }

  async recommendArtworks(dto: RecommendArtworksDto) {
    const query = [
      dto.query,
      ...(dto.preferredThemes ?? []),
      ...(dto.likedArtworkIds ?? []),
    ]
      .filter(Boolean)
      .join(' ');

    const semanticQuery = query || 'Vietnamese modern art museum highlights';

    const result = await this.chroma.queryArtworks(
      semanticQuery,
      dto.availableMinutes && dto.availableMinutes <= 20 ? 3 : 5,
    );

    const ids = result.ids?.[0] ?? [];

    const artworks = await this.prisma.artwork.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        artist: true,
        room: true,
        collection: true,
      },
    });

    const orderedArtworks = ids
      .map((id) => artworks.find((artwork) => artwork.id === id))
      .filter(Boolean);

    const context = orderedArtworks
      .map(
        (artwork: any) =>
          `- ${artwork.title}, ${artwork.artist?.name ?? 'Unknown artist'}, ${artwork.medium ?? 'unknown medium'}: ${artwork.description ?? ''}`,
      )
      .join('\n');

    const reason = await this.gemini.explainRecommendation(
      semanticQuery,
      context,
    );

    return {
      recommendedArtworkIds: orderedArtworks.map((artwork: any) => artwork.id),
      reason,
    };
  }
}
