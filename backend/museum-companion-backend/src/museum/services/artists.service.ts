// src/museum/services/artists.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ArtistsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.artist.findMany({ orderBy: { name: 'asc' } });
  }

  findById(id: string) {
    return this.prisma.artist.findUnique({ where: { id } });
  }
}
