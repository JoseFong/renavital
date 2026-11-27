/*
  Warnings:

  - You are about to drop the column `active` on the `ConfigurationCategories` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ConfigurationCategories" DROP COLUMN "active";

-- AlterTable
ALTER TABLE "Doctor" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Specialty" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true;
