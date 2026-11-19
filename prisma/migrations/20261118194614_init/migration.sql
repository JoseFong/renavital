-- DropForeignKey
ALTER TABLE "PersonEvent" DROP CONSTRAINT "PersonEvent_doctorId_fkey";

-- DropForeignKey
ALTER TABLE "PersonEvent" DROP CONSTRAINT "PersonEvent_eventId_fkey";

-- DropForeignKey
ALTER TABLE "PersonEvent" DROP CONSTRAINT "PersonEvent_patientId_fkey";

-- AlterTable
ALTER TABLE "Event" ALTER COLUMN "startAt" SET DATA TYPE TEXT,
ALTER COLUMN "endAt" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "PersonEvent" ADD CONSTRAINT "PersonEvent_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PersonEvent" ADD CONSTRAINT "PersonEvent_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "Doctor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PersonEvent" ADD CONSTRAINT "PersonEvent_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
