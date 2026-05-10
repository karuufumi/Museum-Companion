// app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma/prisma.module';
import { MuseumModule } from './museum/museum.module';
import { UsersModule } from './users/users.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { FirebaseModule } from './common/firebase/firebase.module';
import { AssistantModule } from './assistant/assistant.module';
import { AssistantController } from './assistant/assistant.controller';
import { AssistantService } from './assistant/assistant.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    MuseumModule,
    FirebaseModule,
    UsersModule,
    AssistantModule,
  ],
  controllers: [UsersController, AssistantController],
  providers: [UsersService, AssistantService],
})
export class AppModule {}
