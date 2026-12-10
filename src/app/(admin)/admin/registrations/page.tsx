import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import RegistrationsPrintClient, {
  type PrintableRegistration,
} from "./RegistrationsPrintClient";

export default async function AdminRegistrationsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const registrations = await prisma.registration.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      retreat: {
        select: {
          title: true,
          status: true,
          startDate: true,
          endDate: true,
          location: true,
        },
      },
      package: {
        select: {
          name: true,
          fullPrice: true,
          depositAmount: true,
        },
      },
      payments: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          status: true,
          method: true,
          amount: true,
          paidAt: true,
          createdAt: true,
          notes: true,
        },
      },
    },
  });

  const now = new Date();
  const activeRetreatStatuses = new Set(["PUBLISHED", "SOLD_OUT"]);
  const retreatSummariesById = new Map<
    string,
    {
      id: string;
      title: string;
      status: string;
      startDate: Date;
      endDate: Date;
      isActive: boolean;
      total: number;
      reserved: number;
      pending: number;
      staff: number;
      totalPaid: number;
      totalDue: number;
    }
  >();

  for (const r of registrations) {
    const existing = retreatSummariesById.get(r.retreatId) ?? {
      id: r.retreatId,
      title: r.retreat.title,
      status: r.retreat.status,
      startDate: r.retreat.startDate,
      endDate: r.retreat.endDate,
      isActive:
        activeRetreatStatuses.has(r.retreat.status) &&
        r.retreat.endDate >= now,
      total: 0,
      reserved: 0,
      pending: 0,
      staff: 0,
      totalPaid: 0,
      totalDue: 0,
    };
    existing.total += 1;
    if (r.status === "CONFIRMED") existing.reserved += 1;
    if (r.status === "PENDING") existing.pending += 1;
    if (r.isStaff) existing.staff += 1;

    if (!r.isStaff && r.status !== "CANCELED" && r.status !== "REFUNDED") {
      existing.totalPaid += r.amountPaid;
      existing.totalDue += r.amountDue;
    }

    retreatSummariesById.set(r.retreatId, existing);
  }

  const retreatSummaries = Array.from(retreatSummariesById.values()).sort((a, b) => {
    if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
    if (a.isActive && b.isActive) {
      return a.startDate.getTime() - b.startDate.getTime();
    }
    return b.startDate.getTime() - a.startDate.getTime();
  });

  const printableRegistrations: PrintableRegistration[] = registrations.map(
    (registration) => ({
      id: registration.id,
      status: registration.status,
      inventoryStatus: registration.inventoryStatus,
      isStaff: registration.isStaff,
      firstName: registration.firstName,
      lastName: registration.lastName,
      email: registration.email,
      phone: registration.phone,
      dateOfBirth: registration.dateOfBirth?.toISOString() ?? null,
      dietaryNeeds: registration.dietaryNeeds,
      healthNotes: registration.healthNotes,
      roomingPref: registration.roomingPref,
      additionalNotes: registration.additionalNotes,
      emergencyName: registration.emergencyName,
      emergencyPhone: registration.emergencyPhone,
      emergencyRel: registration.emergencyRel,
      paymentType: registration.paymentType,
      amountDue: registration.amountDue,
      amountPaid: registration.amountPaid,
      confirmedAt: registration.confirmedAt?.toISOString() ?? null,
      confirmationRef: registration.confirmationRef,
      createdAt: registration.createdAt.toISOString(),
      retreat: {
        title: registration.retreat.title,
        location: registration.retreat.location,
        startDate: registration.retreat.startDate.toISOString(),
        endDate: registration.retreat.endDate.toISOString(),
      },
      package: registration.package
        ? {
            name: registration.package.name,
            fullPrice: registration.package.fullPrice,
            depositAmount: registration.package.depositAmount,
          }
        : null,
      payments: registration.payments.map((payment) => ({
        id: payment.id,
        status: payment.status,
        method: payment.method,
        amount: payment.amount,
        paidAt: payment.paidAt?.toISOString() ?? null,
        createdAt: payment.createdAt.toISOString(),
        notes: payment.notes,
      })),
    })
  );

  return (
    <div className="registrations-admin-page max-w-[1400px] mx-auto px-6 py-10">
      <div className="registration-screen-root">
        <div className="flex items-center justify-between mb-8">
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "2.25rem",
              color: "var(--color-espresso)",
            }}
          >
            Registrations
          </h1>
          <Link
            href="/api/admin/registrations/export"
            className="inline-flex items-center gap-2 px-5 py-2.5 transition-all uppercase"
            style={{
              fontFamily: "Jost",
              fontWeight: 400,
              fontSize: "0.75rem",
              letterSpacing: "0.16em",
              border: "1px solid rgba(184,144,128,0.5)",
              color: "var(--color-espresso)",
            }}
          >
            Export CSV
          </Link>
        </div>

        {retreatSummaries.length > 0 && (
          <div className="mb-6">
            <div className="label-sm text-[#9B8F84] mb-2">
              Retreat Stats &amp; Financials
            </div>
            <div className="space-y-3">
              {retreatSummaries.map((summary) => {
                const balance = Math.max(summary.totalDue - summary.totalPaid, 0);
                const statusLabel = summary.isActive
                  ? "Active"
                  : summary.status.replace(/_/g, " ");
                return (
                  <div
                    key={summary.id}
                    className="p-4 sm:p-5"
                    style={{
                      background: "#FAF7F2",
                      border: "1px solid rgba(228,216,201,0.8)",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="min-w-0">
                        <div
                          style={{
                            fontFamily: "Jost",
                            fontWeight: 400,
                            fontSize: "0.95rem",
                            color: "var(--color-espresso)",
                          }}
                        >
                          {summary.title}
                        </div>
                        <div className="label-sm text-[#9B8F84] mt-1">
                          {formatDate(summary.startDate)} - {formatDate(summary.endDate)}
                        </div>
                      </div>
                      <div
                        className="label-sm px-3 py-1"
                        style={{
                          border: "1px solid rgba(184,144,128,0.35)",
                          color: summary.isActive
                            ? "rgba(90,122,90,1)"
                            : "var(--color-taupe)",
                        }}
                      >
                        {statusLabel}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-4">
                      {[
                        { label: "Total Registrations", value: summary.total },
                        { label: "Reserved", value: summary.reserved },
                        { label: "Pending", value: summary.pending },
                        { label: "Staff", value: summary.staff },
                      ].map((stat) => (
                        <div key={stat.label} className="min-w-0">
                          <div className="label-sm text-[#9B8F84] mb-0.5">
                            {stat.label}
                          </div>
                          <div
                            style={{
                              fontFamily: "Cormorant Garamond, Georgia, serif",
                              fontWeight: 300,
                              fontSize: "1.375rem",
                              color: "var(--color-espresso)",
                              lineHeight: 1,
                            }}
                          >
                            {stat.value}
                          </div>
                        </div>
                      ))}

                      <div className="min-w-0">
                        <div className="label-sm text-[#9B8F84] mb-0.5">
                          Collected
                        </div>
                        <div
                          style={{
                            fontFamily: "Cormorant Garamond, Georgia, serif",
                            fontWeight: 300,
                            fontSize: "1.375rem",
                            color: "rgba(90,122,90,1)",
                            lineHeight: 1,
                          }}
                        >
                          {formatCurrency(summary.totalPaid)}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="label-sm text-[#9B8F84] mb-0.5">
                          Balance Due
                        </div>
                        <div
                          style={{
                            fontFamily: "Cormorant Garamond, Georgia, serif",
                            fontWeight: 300,
                            fontSize: "1.375rem",
                            color:
                              balance > 0
                                ? "rgba(212,149,106,1)"
                                : "var(--color-taupe-light)",
                            lineHeight: 1,
                          }}
                        >
                          {formatCurrency(balance)}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="label-sm text-[#9B8F84] mb-0.5">
                          Total Expected
                        </div>
                        <div
                          style={{
                            fontFamily: "Cormorant Garamond, Georgia, serif",
                            fontWeight: 300,
                            fontSize: "1.375rem",
                            color: "var(--color-espresso)",
                            lineHeight: 1,
                          }}
                        >
                          {formatCurrency(summary.totalDue)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <RegistrationsPrintClient
        generatedOn={formatDate(new Date())}
        registrations={printableRegistrations}
      />
    </div>
  );
}
