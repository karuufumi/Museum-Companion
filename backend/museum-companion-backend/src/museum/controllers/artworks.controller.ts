// src/museum/controllers/artworks.controller.ts
import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
} from '@nestjs/common';
import { ArtworksService } from '../services/artworks.service';

@Controller('artworks')
export class ArtworksController {
  constructor(private readonly artworksService: ArtworksService) {}

  @Get()
  findAll() {
    return this.artworksService.findAll();
  }

  @Get('search')
  search(
    @Query('query') query?: string,
    @Query('q') q?: string,
    @Query('category') category?: string,
  ) {
    return this.artworksService.search(query ?? q, category);
  }

  @Get('recommendations')
  findRecommended(@Query('limit') limit?: string) {
    return this.artworksService.findRecommended(
      limit ? Number(limit) : undefined,
    );
  }

  @Get('code/:code')
  async findByCode(@Param('code') code: string) {
    const artwork = await this.artworksService.findByCode(code);

    if (!artwork) {
      throw new NotFoundException('Artwork not found for this QR code.');
    }

    return artwork;
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const artwork = await this.artworksService.findById(id);

    if (!artwork) {
      throw new NotFoundException('Artwork not found.');
    }

    return artwork;
  }
}
