import { Controller, Get, Param } from '@nestjs/common';
import { ArtworksService } from './artworks.service';

@Controller('artworks')
export class ArtworksController {
  constructor(private readonly artworksService: ArtworksService) {}

  @Get()
  findAll() {
    return this.artworksService.findAll();
  }

  @Get('qr/:code')
  findByQr(@Param('code') code: string) {
    return this.artworksService.findByQr(code);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.artworksService.findOne(Number(id));
  }
}
