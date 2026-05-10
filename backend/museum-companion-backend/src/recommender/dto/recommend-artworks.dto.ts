// src/recommender/dto/recommend-artworks.dto.ts
export class RecommendArtworksDto {
  query?: string;
  likedArtworkIds?: string[];
  preferredThemes?: string[];
  availableMinutes?: number;
}
