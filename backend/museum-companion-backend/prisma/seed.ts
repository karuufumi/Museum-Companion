import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.tourArtwork.deleteMany();
  await prisma.artwork.deleteMany();
  await prisma.tour.deleteMany();
  await prisma.museumCollection.deleteMany();
  await prisma.museumRoom.deleteMany();
  await prisma.artist.deleteMany();

  await prisma.artist.createMany({
    data: [
      {
        id: 'artist-nguyen-gia-tri',
        name: 'Nguyễn Gia Trí',
        birthYear: 1908,
        deathYear: 1993,
        nationality: 'Vietnamese',
        biography:
          'A major Vietnamese modern artist known for elevating lacquer painting into a refined modern art form.',
        portraitImageUrl:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
      },
      {
        id: 'artist-to-ngoc-van',
        name: 'Tô Ngọc Vân',
        birthYear: 1906,
        deathYear: 1954,
        nationality: 'Vietnamese',
        biography:
          'A prominent Vietnamese painter associated with modern Vietnamese art and elegant portraiture.',
        portraitImageUrl:
          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde',
      },
      {
        id: 'artist-tran-van-can',
        name: 'Trần Văn Cẩn',
        birthYear: 1910,
        deathYear: 1994,
        nationality: 'Vietnamese',
        biography:
          'A leading Vietnamese modern painter known for works across lacquer, oil, silk, and woodcut.',
        portraitImageUrl:
          'https://images.unsplash.com/photo-1527980965255-d3b416303d12',
      },
      {
        id: 'artist-nguyen-sang',
        name: 'Nguyễn Sáng',
        birthYear: 1923,
        deathYear: 1988,
        nationality: 'Vietnamese',
        biography:
          'A Vietnamese modern artist recognized for expressive compositions, portraits, and lacquer works.',
        portraitImageUrl:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d',
      },
      {
        id: 'artist-bui-xuan-phai',
        name: 'Bùi Xuân Phái',
        birthYear: 1920,
        deathYear: 1988,
        nationality: 'Vietnamese',
        biography:
          'A major Vietnamese modern painter best known for expressive paintings of Hanoi old streets.',
        portraitImageUrl:
          'https://images.unsplash.com/photo-1527980965255-d3b416303d12',
      },
    ],
  });

  await prisma.museumRoom.createMany({
    data: [
      {
        id: 'room-1',
        roomNumber: '1',
        title: 'Modern Vietnamese Beginnings',
        building: 'Building 1',
        floor: 1,
        description:
          'An introductory gallery for early Vietnamese modern art, portraiture, and colonial-era art education.',
        mapX: 0.08,
        mapY: 0.68,
        mapWidth: 0.2,
        mapHeight: 0.18,
      },
      {
        id: 'room-2',
        roomNumber: '2',
        title: 'Lacquer and National Identity',
        building: 'Building 1',
        floor: 1,
        description:
          'A focused room exploring lacquer as a modern Vietnamese artistic language.',
        mapX: 0.32,
        mapY: 0.68,
        mapWidth: 0.22,
        mapHeight: 0.18,
      },
      {
        id: 'room-3',
        roomNumber: '3',
        title: 'War, Memory, and People',
        building: 'Building 1',
        floor: 1,
        description:
          'Works centered on social life, resilience, conflict, and collective memory.',
        mapX: 0.58,
        mapY: 0.68,
        mapWidth: 0.26,
        mapHeight: 0.18,
      },
      {
        id: 'room-4',
        roomNumber: '4',
        title: 'Silk, Oil, and Daily Life',
        building: 'Building 1',
        floor: 1,
        description:
          'A quieter gallery about domestic scenes, women, students, and daily life.',
        mapX: 0.2,
        mapY: 0.38,
        mapWidth: 0.26,
        mapHeight: 0.2,
      },
    ],
  });

  await prisma.museumCollection.createMany({
    data: [
      {
        id: 'collection-modern-vietnam',
        title: 'Modern Vietnamese Art',
        description:
          'A collection introducing key artists, materials, and visual themes in Vietnamese modern art.',
        coverImageUrl:
          'https://images.unsplash.com/photo-1547891654-e66ed7ebb968',
      },
      {
        id: 'collection-lacquer',
        title: 'Vietnamese Lacquer',
        description:
          'A focused selection of lacquer works showing depth, gold tones, layered surfaces, and symbolic imagery.',
        coverImageUrl:
          'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5',
      },
    ],
  });

  await prisma.artwork.createMany({
    data: [
      {
        id: 'artwork-thieu-nu-ben-hoa-hue',
        title: 'Young Woman beside Lilies',
        imageUrl: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4',
        artistId: 'artist-to-ngoc-van',
        roomId: 'room-1',
        collectionId: 'collection-modern-vietnam',
        year: '1943',
        medium: 'Oil on canvas',
        dimensions: 'Approx. 100 x 80 cm',
        description:
          'A graceful portrait emphasizing softness, stillness, white lilies, and the elegance of modern Vietnamese painting.',
        audioUrl: null,
        qrCode: 'ART-THIEU-NU-BEN-HOA-HUE',
      },
      {
        id: 'artwork-vuon-xuan-trung-nam-bac',
        title: 'Spring Garden of Central, Southern and Northern Vietnam',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5',
        artistId: 'artist-nguyen-gia-tri',
        roomId: 'room-2',
        collectionId: 'collection-lacquer',
        year: '1969–1989',
        medium: 'Lacquer on wood',
        dimensions: 'Large multi-panel lacquer work',
        description:
          'A monumental lacquer composition using layered colors, gold tones, and symbolic figures to evoke Vietnamese cultural unity.',
        audioUrl: null,
        qrCode: 'ART-VUON-XUAN',
      },
      {
        id: 'artwork-em-thuy',
        title: 'Portrait of Thúy',
        imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262',
        artistId: 'artist-tran-van-can',
        roomId: 'room-4',
        collectionId: 'collection-modern-vietnam',
        year: '1943',
        medium: 'Oil on canvas',
        dimensions: 'Approx. 60 x 45 cm',
        description:
          'A sensitive portrait of a young girl, notable for its calm expression, warm palette, and intimate atmosphere.',
        audioUrl: null,
        qrCode: 'ART-EM-THUY',
      },
      {
        id: 'artwork-ket-nap-dang-o-dien-bien-phu',
        title: 'Party Admission at Điện Biên Phủ',
        imageUrl: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d',
        artistId: 'artist-nguyen-sang',
        roomId: 'room-3',
        collectionId: 'collection-modern-vietnam',
        year: '1963',
        medium: 'Lacquer on wood',
        dimensions: 'Approx. 112 x 180 cm',
        description:
          'A dramatic lacquer work focused on wartime commitment, collective spirit, and historical memory.',
        audioUrl: null,
        qrCode: 'ART-DIEN-BIEN-PHU',
      },
      {
        id: 'artwork-thieu-nu-ao-dai',
        title: 'Young Woman in Áo Dài',
        imageUrl: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9',
        artistId: 'artist-nguyen-gia-tri',
        roomId: 'room-2',
        collectionId: 'collection-lacquer',
        year: '1939',
        medium: 'Lacquer on wood',
        dimensions: '100 x 80 cm',
        description:
          'A decorative lacquer-inspired composition highlighting the áo dài, refined posture, and Indochine-era elegance.',
        audioUrl: null,
        qrCode: 'ART-THIEU-NU-AO-DAI',
      },
      {
        id: 'artwork-hanoi-old-quarter',
        title: 'Hanoi Old Quarter',
        imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
        artistId: 'artist-bui-xuan-phai',
        roomId: 'room-1',
        collectionId: 'collection-modern-vietnam',
        year: '1972',
        medium: 'Oil on canvas',
        dimensions: 'Approx. 70 x 90 cm',
        description:
          'An expressive street scene associated with Bùi Xuân Phái and his paintings of old Hanoi.',
        audioUrl: null,
        qrCode: 'ART-HANOI-OLD-QUARTER',
      },
    ],
  });

  await prisma.tour.createMany({
    data: [
      {
        id: 'tour-modern-vietnam',
        title: 'Modern Vietnamese Highlights',
        description:
          'A short introductory route through key portraits, lacquer works, and historical paintings.',
        coverImageUrl:
          'https://images.unsplash.com/photo-1547891654-e66ed7ebb968',
        durationMinutes: 35,
        difficulty: 'Easy',
      },
      {
        id: 'tour-lacquer-focus',
        title: 'Vietnamese Lacquer Focus',
        description:
          'A focused route for visitors interested in lacquer technique, depth, gold surfaces, and national imagery.',
        coverImageUrl:
          'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5',
        durationMinutes: 25,
        difficulty: 'Medium',
      },
    ],
  });

  await prisma.tourArtwork.createMany({
    data: [
      {
        tourId: 'tour-modern-vietnam',
        artworkId: 'artwork-thieu-nu-ben-hoa-hue',
        order: 1,
      },
      {
        tourId: 'tour-modern-vietnam',
        artworkId: 'artwork-em-thuy',
        order: 2,
      },
      {
        tourId: 'tour-modern-vietnam',
        artworkId: 'artwork-vuon-xuan-trung-nam-bac',
        order: 3,
      },
      {
        tourId: 'tour-modern-vietnam',
        artworkId: 'artwork-ket-nap-dang-o-dien-bien-phu',
        order: 4,
      },
      {
        tourId: 'tour-modern-vietnam',
        artworkId: 'artwork-hanoi-old-quarter',
        order: 5,
      },
      {
        tourId: 'tour-lacquer-focus',
        artworkId: 'artwork-thieu-nu-ao-dai',
        order: 1,
      },
      {
        tourId: 'tour-lacquer-focus',
        artworkId: 'artwork-vuon-xuan-trung-nam-bac',
        order: 2,
      },
      {
        tourId: 'tour-lacquer-focus',
        artworkId: 'artwork-ket-nap-dang-o-dien-bien-phu',
        order: 3,
      },
    ],
  });

  console.log('Seed completed.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
