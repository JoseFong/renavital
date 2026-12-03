-- DropForeignKey
ALTER TABLE "MedicalProcedureConfiguration" DROP CONSTRAINT "MedicalProcedureConfiguration_configurationId_fkey";

-- DropForeignKey
ALTER TABLE "MedicalProcedureConfiguration" DROP CONSTRAINT "MedicalProcedureConfiguration_medicalProcedureId_fkey";

-- DropForeignKey
ALTER TABLE "MedicalProcedureSpecialty" DROP CONSTRAINT "MedicalProcedureSpecialty_medicalProcedureId_fkey";

-- DropForeignKey
ALTER TABLE "MedicalProcedureSpecialty" DROP CONSTRAINT "MedicalProcedureSpecialty_specialtyId_fkey";

-- AddForeignKey
ALTER TABLE "MedicalProcedureConfiguration" ADD CONSTRAINT "MedicalProcedureConfiguration_medicalProcedureId_fkey" FOREIGN KEY ("medicalProcedureId") REFERENCES "MedicalProcedure"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalProcedureConfiguration" ADD CONSTRAINT "MedicalProcedureConfiguration_configurationId_fkey" FOREIGN KEY ("configurationId") REFERENCES "Configuration"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalProcedureSpecialty" ADD CONSTRAINT "MedicalProcedureSpecialty_medicalProcedureId_fkey" FOREIGN KEY ("medicalProcedureId") REFERENCES "MedicalProcedure"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalProcedureSpecialty" ADD CONSTRAINT "MedicalProcedureSpecialty_specialtyId_fkey" FOREIGN KEY ("specialtyId") REFERENCES "Specialty"("id") ON DELETE CASCADE ON UPDATE CASCADE;
