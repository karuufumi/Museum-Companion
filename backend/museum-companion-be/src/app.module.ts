import { Module } from '@nestjs/common';
import { ArtworksModule } from './modules/artworks/artworks.module';
import { ToursModule } from './modules/tours/tours.module';
import { MapModule } from './modules/map/map.module';
import { GameModule } from './modules/game/game.module';
import { PrismaModule } from './prisma/prisma.module';
import { AssistantModule } from './modules/assistant/assistant.module';

@Module({
  imports: [
    ArtworksModule,
    ToursModule,
    MapModule,
    GameModule,
    PrismaModule,
    AssistantModule,
  ],
})
export class AppModule {}
