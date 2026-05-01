/*
  Warnings:

  - Added the required column `age` to the `Competition` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Competition` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Competition" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "time" TEXT NOT NULL,
    "age" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "swimmingPoolId" INTEGER NOT NULL,
    CONSTRAINT "Competition_swimmingPoolId_fkey" FOREIGN KEY ("swimmingPoolId") REFERENCES "SwimmingPool" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Competition_id_fkey" FOREIGN KEY ("id") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Competition" ("date", "id", "swimmingPoolId", "time") SELECT "date", "id", "swimmingPoolId", "time" FROM "Competition";
DROP TABLE "Competition";
ALTER TABLE "new_Competition" RENAME TO "Competition";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
