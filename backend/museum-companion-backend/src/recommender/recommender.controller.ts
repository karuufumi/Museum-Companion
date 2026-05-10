// src/recommender/recommender.controller.ts
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { FirebaseAuthGuard } from '../common/auth/firebase-auth.guard';
import { RecommenderService } from './recommender.service';
import { RecommendArtworksDto } from './dto/recommend-artworks.dto';

@UseGuards(FirebaseAuthGuard)
@Controller('recommendations')
export class RecommenderController {
  constructor(private readonly recommenderService: RecommenderService) {}

  @Post('index-artworks')
  indexArtworks() {
    return this.recommenderService.indexArtworks();
  }

  @Post('artworks')
  recommendArtworks(@Body() dto: RecommendArtworksDto) {
    return this.recommenderService.recommendArtworks(dto);
  }
}
