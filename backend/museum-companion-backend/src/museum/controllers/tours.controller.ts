// src/museum/controllers/tours.controller.ts
import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { ToursService } from '../services/tours.service';

@Controller('tours')
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  @Get()
  findAll() {
    return this.toursService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const tour = await this.toursService.findById(id);
    if (!tour) throw new NotFoundException('Tour not found.');
    return tour;
  }
}
