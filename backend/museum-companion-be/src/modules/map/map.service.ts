import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MapService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllRooms() {
    return this.prisma.museumRoom.findMany({
      orderBy: [{ building: 'asc' }, { floor: 'asc' }, { roomNumber: 'asc' }],
    });
  }

  async findRoom(id: string) {
    const room = await this.prisma.museumRoom.findUnique({
      where: { id },
    });

    if (!room) {
      throw new NotFoundException('Room not found');
    }

    return room;
  }
}
