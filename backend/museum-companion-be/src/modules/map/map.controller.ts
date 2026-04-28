import { Controller, Get, Param } from '@nestjs/common';
import { MapService } from './map.service';

@Controller('map')
export class MapController {
  constructor(private readonly mapService: MapService) {}

  @Get('rooms')
  findAllRooms() {
    return this.mapService.findAllRooms();
  }

  @Get('rooms/:id')
  findRoom(@Param('id') id: string) {
    return this.mapService.findRoom(id);
  }
}
