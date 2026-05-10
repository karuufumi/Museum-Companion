// src/museum/controllers/artists.controller.ts
import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { ArtistsService } from '../services/artists.service';

@Controller('artists')
export class ArtistsController {
  constructor(private readonly artistsService: ArtistsService) {}

  @Get()
  findAll() {
    return this.artistsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const artist = await this.artistsService.findById(id);
    if (!artist) throw new NotFoundException('Artist not found.');
    return artist;
  }
}
