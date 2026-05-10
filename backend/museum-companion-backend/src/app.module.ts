// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './common/prisma/prisma.module';
import { FirebaseModule } from './common/firebase/firebase.module';
import { MuseumModule } from './museum/museum.module';
import { UsersModule } from './users/users.module';
import { AssistantModule } from './assistant/assistant.module';
import { RecommenderModule } from './recommender/recommender.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    FirebaseModule,
    MuseumModule,
    UsersModule,
    AssistantModule,
    RecommenderModule,
  ],
})
export class AppModule {}
