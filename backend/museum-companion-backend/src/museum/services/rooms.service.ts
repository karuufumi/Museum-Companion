// src/museum/services/rooms.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const rooms = await this.prisma.museumRoom.findMany({
      include: { artworks: { select: { id: true } } },
      orderBy: [{ floor: 'asc' }, { roomNumber: 'asc' }],
    });

    return rooms.map((room) => ({
      id: room.id,
      roomNumber: room.roomNumber,
      title: room.title,
      building: room.building,
      floor: String(room.floor),
      description: room.description,
      mapX: room.mapX,
      mapY: room.mapY,
      mapWidth: room.mapWidth,
      mapHeight: room.mapHeight,
      artworkIds: room.artworks.map((artwork) => artwork.id),
    }));
  }

  async findById(id: string) {
    const room = await this.prisma.museumRoom.findUnique({
      where: { id },
      include: { artworks: { select: { id: true } } },
    });

    if (!room) return null;

    return {
      id: room.id,
      roomNumber: room.roomNumber,
      title: room.title,
      building: room.building,
      floor: String(room.floor),
      description: room.description,
      mapX: room.mapX,
      mapY: room.mapY,
      mapWidth: room.mapWidth,
      mapHeight: room.mapHeight,
      artworkIds: room.artworks.map((artwork) => artwork.id),
    };
  }
}
