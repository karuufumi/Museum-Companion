// src/museum/services/collections.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class CollectionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const collections = await this.prisma.museumCollection.findMany({
      include: { artworks: { select: { id: true } } },
      orderBy: { title: 'asc' },
    });

    return collections.map((collection) => ({
      id: collection.id,
      title: collection.title,
      description: collection.description,
      coverImageUrl: collection.coverImageUrl,
      artworkIds: collection.artworks.map((artwork) => artwork.id),
    }));
  }

  async findById(id: string) {
    const collection = await this.prisma.museumCollection.findUnique({
      where: { id },
      include: { artworks: { select: { id: true } } },
    });

    if (!collection) return null;

    return {
      id: collection.id,
      title: collection.title,
      description: collection.description,
      coverImageUrl: collection.coverImageUrl,
      artworkIds: collection.artworks.map((artwork) => artwork.id),
    };
  }
}
