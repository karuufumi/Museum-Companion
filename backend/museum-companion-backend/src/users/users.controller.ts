import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import type { DecodedIdToken } from 'firebase-admin/auth';

import { FirebaseAuthGuard } from '../common/auth/firebase-auth.guard';
import { CurrentFirebaseUser } from '../common/auth/current-firebase-user.decorator';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { AddScoreDto } from './dto/add-score.dto';

@UseGuards(FirebaseAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getMe(@CurrentFirebaseUser() firebaseUser: DecodedIdToken) {
    return this.usersService.getMe(firebaseUser);
  }

  @Patch('me')
  updateMe(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.updateMe(firebaseUser, dto);
  }

  @Post('me/score')
  addScore(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Body() dto: AddScoreDto,
  ) {
    return this.usersService.addScore(firebaseUser, dto.amount);
  }

  @Get('me/saved-artworks')
  getSavedArtworks(@CurrentFirebaseUser() firebaseUser: DecodedIdToken) {
    return this.usersService.getSavedArtworks(firebaseUser);
  }

  @Post('me/saved-artworks/:artworkId')
  saveArtwork(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Param('artworkId') artworkId: string,
  ) {
    return this.usersService.saveArtwork(firebaseUser, artworkId);
  }

  @Delete('me/saved-artworks/:artworkId')
  removeSavedArtwork(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Param('artworkId') artworkId: string,
  ) {
    return this.usersService.removeSavedArtwork(firebaseUser, artworkId);
  }

  @Get('me/saved-tours')
  getSavedTours(@CurrentFirebaseUser() firebaseUser: DecodedIdToken) {
    return this.usersService.getSavedTours(firebaseUser);
  }

  @Post('me/saved-tours/:tourId')
  saveTour(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Param('tourId') tourId: string,
  ) {
    return this.usersService.saveTour(firebaseUser, tourId);
  }

  @Delete('me/saved-tours/:tourId')
  removeSavedTour(
    @CurrentFirebaseUser() firebaseUser: DecodedIdToken,
    @Param('tourId') tourId: string,
  ) {
    return this.usersService.removeSavedTour(firebaseUser, tourId);
  }
}
