/*
  Warnings:

  - Added the required column `lastCodeReset` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `quoteCodeResetLife` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `countryCode` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastPasswordReset` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `passwordResetCodeLife` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "lastCodeReset" TEXT NOT NULL,
ADD COLUMN     "quoteCodeResetLife" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "countryCode" TEXT NOT NULL,
ADD COLUMN     "lastPasswordReset" TEXT NOT NULL,
ADD COLUMN     "passwordResetCodeLife" INTEGER NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL;
