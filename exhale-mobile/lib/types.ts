export interface RetreatPackage {
  id: string;
  name: string;
  fullPrice: number;
  depositAmount: number;
  capacity: number;
  available: number;
  description?: string | null;
  isActive: boolean;
  sortOrder: number;
}

export interface Retreat {
  id: string;
  title: string;
  slug: string;
  status: "DRAFT" | "PUBLISHED" | "SOLD_OUT" | "COMPLETED" | "CANCELED";
  location: string;
  startDate: string;
  endDate: string;
  capacity: number;
  spotsRemaining: number;
  packages: RetreatPackage[];
  _count?: { registrations: number };
  budget?: RetreatBudget | null;
}

export interface BudgetFacilitator {
  id: string;
  name: string;
  cost: number;
}

export interface RetreatBudget {
  id: string;
  retreatId: string;
  hotelBuyout: number;
  foodBudget: number;
  decorBudget: number;
  miscBudget: number;
  notes?: string | null;
  facilitatorCosts: BudgetFacilitator[];
}

export interface Profitability {
  fixedCosts: number;
  actualExpenses: number;
  fullRevenue: number;
  confirmedRevenue: number;
  projectedProfit: number;
  currentProfit: number;
  totalCapacity: number;
  confirmedRegistrations: number;
  overallBreakEven: number | null;
  packageBreakdown: {
    id: string;
    name: string;
    fullPrice: number;
    capacity: number;
    available: number;
    registered: number;
    breakEvenCount: number | null;
  }[];
}

export interface Registration {
  id: string;
  retreatId: string;
  packageId?: string | null;
  status: "PENDING" | "CONFIRMED" | "WAITLISTED" | "CANCELED" | "REFUNDED";
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  dietaryNeeds?: string | null;
  healthNotes?: string | null;
  emergencyName?: string | null;
  emergencyPhone?: string | null;
  emergencyRel?: string | null;
  amountDue: number;
  amountPaid: number;
  retreat?: { id: string; title: string; startDate: string; endDate: string; location: string };
  package?: { id: string; name: string; fullPrice: number } | null;
  createdAt: string;
}

export interface Expense {
  id: string;
  retreatId?: string | null;
  description: string;
  amount: number;
  category?: string | null;
  date: string;
  notes?: string | null;
  receiptId?: string | null;
  retreat?: { id: string; title: string } | null;
  receipt?: PendingReceipt | null;
  createdAt: string;
}

export interface PendingReceipt {
  id: string;
  imageUrl: string;
  thumbnailUrl?: string | null;
  notes?: string | null;
  status: "UNREVIEWED" | "ALLOCATED" | "DISMISSED";
  uploadedAt: string;
  expense?: Expense | null;
}
