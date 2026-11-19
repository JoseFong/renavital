/*
  Warnings:

  - Added the required column `productTaxRate` to the `QuoteItems` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "QuoteItems" ADD COLUMN     "productTaxRate" DOUBLE PRECISION NOT NULL;

-- AddForeignKey
ALTER TABLE "QuoteItems" ADD CONSTRAINT "QuoteItems_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;
