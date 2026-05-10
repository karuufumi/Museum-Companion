-- DropForeignKey
ALTER TABLE "TourArtwork" DROP CONSTRAINT "TourArtwork_artworkId_fkey";

-- DropForeignKey
ALTER TABLE "TourArtwork" DROP CONSTRAINT "TourArtwork_tourId_fkey";

-- CreateTable
CREATE TABLE "SavedArtwork" (
    "userId" TEXT NOT NULL,
    "artworkId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedArtwork_pkey" PRIMARY KEY ("userId","artworkId")
);

-- CreateTable
CREATE TABLE "SavedTour" (
    "userId" TEXT NOT NULL,
    "tourId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedTour_pkey" PRIMARY KEY ("userId","tourId")
);

-- AddForeignKey
ALTER TABLE "TourArtwork" ADD CONSTRAINT "TourArtwork_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "Tour"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TourArtwork" ADD CONSTRAINT "TourArtwork_artworkId_fkey" FOREIGN KEY ("artworkId") REFERENCES "Artwork"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedArtwork" ADD CONSTRAINT "SavedArtwork_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedArtwork" ADD CONSTRAINT "SavedArtwork_artworkId_fkey" FOREIGN KEY ("artworkId") REFERENCES "Artwork"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedTour" ADD CONSTRAINT "SavedTour_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedTour" ADD CONSTRAINT "SavedTour_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "Tour"("id") ON DELETE CASCADE ON UPDATE CASCADE;
