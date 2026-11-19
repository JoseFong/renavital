-- AlterTable
ALTER TABLE "MedicalProcedure" ADD COLUMN     "defaultConfigurationId" INTEGER;

-- AddForeignKey
ALTER TABLE "MedicalProcedure" ADD CONSTRAINT "MedicalProcedure_defaultConfigurationId_fkey" FOREIGN KEY ("defaultConfigurationId") REFERENCES "Configuration"("id") ON DELETE SET NULL ON UPDATE CASCADE;
