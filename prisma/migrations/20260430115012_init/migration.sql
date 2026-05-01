-- CreateTable
CREATE TABLE "Swim" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "event" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "competitionId" INTEGER,
    CONSTRAINT "Swim_competitionId_fkey" FOREIGN KEY ("competitionId") REFERENCES "Competition" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
