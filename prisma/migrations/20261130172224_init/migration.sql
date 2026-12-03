-- AlterTable
ALTER TABLE "Anesthesia" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Code" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "CodeUsage" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Configuration" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "ConfigurationCategories" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Doctor" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "DoctorSpecialty" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "ExchangeRate" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "MedicalProcedure" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "MedicalProcedureConfiguration" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "MedicalProcedureSpecialty" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "PersonEvent" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Procedure" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "ProductCategory" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "ProductClassification" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Room" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Rule" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "RuleTarget" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Specialty" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "Stay" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- AlterTable
ALTER TABLE "UserRole" ADD COLUMN     "createdAt" TEXT NOT NULL DEFAULT '2026-11-30T09:00:00';

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" SERIAL NOT NULL,
    "entity" TEXT NOT NULL,
    "entityId" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "userId" INTEGER,
    "date" TEXT NOT NULL,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
