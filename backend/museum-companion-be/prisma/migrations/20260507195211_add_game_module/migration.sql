-- CreateTable
CREATE TABLE "GameScenario" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "roomId" TEXT,
    "artworkId" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'EASY',

    CONSTRAINT "GameScenario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GameChoice" (
    "id" TEXT NOT NULL,
    "scenarioId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "resultText" TEXT NOT NULL,
    "scoreChange" INTEGER NOT NULL DEFAULT 0,
    "nextScenarioId" TEXT,

    CONSTRAINT "GameChoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GameSession" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "scenarioId" TEXT NOT NULL,
    "score" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GameSession_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "GameChoice" ADD CONSTRAINT "GameChoice_scenarioId_fkey" FOREIGN KEY ("scenarioId") REFERENCES "GameScenario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GameSession" ADD CONSTRAINT "GameSession_scenarioId_fkey" FOREIGN KEY ("scenarioId") REFERENCES "GameScenario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
