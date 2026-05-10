import { Module } from '@nestjs/common';
import { ArtworksController } from './controllers/artworks.controller';
import { ArtistsController } from './controllers/artists.controller';
import { RoomsController } from './controllers/rooms.controller';
import { CollectionsController } from './controllers/collections.controller';
import { ToursController } from './controllers/tours.controller';

import { ArtworksService } from './services/artworks.service';
import { ArtistsService } from './services/artists.service';
import { RoomsService } from './services/rooms.service';
import { CollectionsService } from './services/collections.service';
import { ToursService } from './services/tours.service';

@Module({
  controllers: [
    ArtworksController,
    ArtistsController,
    RoomsController,
    CollectionsController,
    ToursController,
  ],
  providers: [
    ArtworksService,
    ArtistsService,
    RoomsService,
    CollectionsService,
    ToursService,
  ],
})
export class MuseumModule {}
