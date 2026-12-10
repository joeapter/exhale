-- Trip template: interest-only status, flexible date label, headline price,
-- and a per-trip page design.

-- AlterEnum
ALTER TYPE "RetreatStatus" ADD VALUE 'INTEREST';

-- AlterTable
ALTER TABLE "retreats" ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'ILS',
ADD COLUMN     "dateLabel" TEXT,
ADD COLUMN     "pageDesign" TEXT NOT NULL DEFAULT 'standard',
ADD COLUMN     "priceFrom" INTEGER;
