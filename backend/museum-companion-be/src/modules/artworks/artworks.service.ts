import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ArtworksService {
  private readonly artworks = [
    {
      id: 1,
      title: 'Portrait of a Lady',
      artist: 'Unknown Artist',
      roomId: 1,
      qrCode: 'ART-001',
      description: 'A classical portrait displayed in the main gallery.',
      imageUrl: '/images/artworks/portrait.jpg',
    },
    {
      id: 2,
      title: 'Southern Landscape',
      artist: 'Vietnamese Artist',
      roomId: 2,
      qrCode: 'ART-002',
      description: 'A landscape painting inspired by southern Vietnam.',
      imageUrl: '/images/artworks/landscape.jpg',
    },
  ];

  findAll() {
    return this.artworks;
  }

  findOne(id: number) {
    const artwork = this.artworks.find((a) => a.id === id);
    if (!artwork) throw new NotFoundException('Artwork not found');
    return artwork;
  }

  findByQr(code: string) {
    const artwork = this.artworks.find((a) => a.qrCode === code);
    if (!artwork) throw new NotFoundException('QR artwork not found');
    return artwork;
  }
}
