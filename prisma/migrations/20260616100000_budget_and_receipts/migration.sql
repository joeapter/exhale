-- CreateEnum
CREATE TYPE "PendingReceiptStatus" AS ENUM ('UNREVIEWED', 'ALLOCATED', 'DISMISSED');

-- AlterTable: add receiptId to expenses
ALTER TABLE "expenses" ADD COLUMN "receiptId" TEXT;

-- CreateTable: pending_receipts
CREATE TABLE "pending_receipts" (
    "id" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "thumbnailUrl" TEXT,
    "notes" TEXT,
    "status" "PendingReceiptStatus" NOT NULL DEFAULT 'UNREVIEWED',
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pending_receipts_pkey" PRIMARY KEY ("id")
);

-- CreateTable: retreat_budgets
CREATE TABLE "retreat_budgets" (
    "id" TEXT NOT NULL,
    "retreatId" TEXT NOT NULL,
    "hotelBuyout" INTEGER NOT NULL DEFAULT 0,
    "foodBudget" INTEGER NOT NULL DEFAULT 0,
    "decorBudget" INTEGER NOT NULL DEFAULT 0,
    "miscBudget" INTEGER NOT NULL DEFAULT 0,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "retreat_budgets_pkey" PRIMARY KEY ("id")
);

-- CreateTable: budget_facilitators
CREATE TABLE "budget_facilitators" (
    "id" TEXT NOT NULL,
    "budgetId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cost" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "budget_facilitators_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "expenses_receiptId_key" ON "expenses"("receiptId");

-- CreateIndex
CREATE UNIQUE INDEX "retreat_budgets_retreatId_key" ON "retreat_budgets"("retreatId");

-- AddForeignKey
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_receiptId_fkey" FOREIGN KEY ("receiptId") REFERENCES "pending_receipts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "retreat_budgets" ADD CONSTRAINT "retreat_budgets_retreatId_fkey" FOREIGN KEY ("retreatId") REFERENCES "retreats"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_facilitators" ADD CONSTRAINT "budget_facilitators_budgetId_fkey" FOREIGN KEY ("budgetId") REFERENCES "retreat_budgets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
