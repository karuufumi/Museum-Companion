// src/museum/controllers/collections.controller.ts
import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { CollectionsService } from '../services/collections.service';

@Controller('collections')
export class CollectionsController {
  constructor(private readonly collectionsService: CollectionsService) {}

  @Get()
  findAll() {
    return this.collectionsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const collection = await this.collectionsService.findById(id);
    if (!collection) throw new NotFoundException('Collection not found.');
    return collection;
  }
}
