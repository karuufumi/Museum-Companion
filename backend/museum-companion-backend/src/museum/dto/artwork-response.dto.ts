// src/museum/dto/artwork-response.dto.ts
export class ArtworkResponseDto {
  id: string;
  title: string;
  imageUrl?: string | null;
  artistId?: string | null;
  roomId?: string | null;
  collectionId?: string | null;
  year?: string | null;
  medium?: string | null;
  dimensions?: string | null;
  description?: string | null;
  audioUrl?: string | null;
  qrCode?: string | null;
}
