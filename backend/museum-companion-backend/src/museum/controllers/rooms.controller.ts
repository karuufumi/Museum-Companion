// src/museum/controllers/rooms.controller.ts
import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { RoomsService } from '../services/rooms.service';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Get()
  findAll() {
    return this.roomsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const room = await this.roomsService.findById(id);
    if (!room) throw new NotFoundException('Room not found.');
    return room;
  }
}
