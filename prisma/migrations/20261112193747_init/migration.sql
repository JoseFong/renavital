/*
  Warnings:

  - Added the required column `productTaxExempt` to the `QuoteItems` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "QuoteItems" ADD COLUMN     "productTaxExempt" BOOLEAN NOT NULL;
