"use client";

import { useState, useEffect, useCallback } from "react";

interface Facilitator {
  id?: string;
  name: string;
  cost: number;
}

interface Package {
  id: string;
  name: string;
  fullPrice: number;
  capacity: number;
  available: number;
  registered: number;
  breakEvenCount: number | null;
}

interface Profitability {
  fixedCosts: number;
  actualExpenses: number;
  fullRevenue: number;
  confirmedRevenue: number;
  projectedProfit: number;
  currentProfit: number;
  totalCapacity: number;
  confirmedRegistrations: number;
  overallBreakEven: number | null;
  packageBreakdown: Package[];
}

const ils = (agorot: number) =>
  new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS", maximumFractionDigits: 0 }).format(agorot / 100);

const inputStyle = {
  fontFamily: "Jost",
  fontWeight: 300,
  fontSize: "0.9375rem",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(184,144,128,0.45)",
  color: "var(--color-espresso)",
  padding: "0.5rem 0",
  width: "100%",
  outline: "none",
};

const labelStyle = {
  fontFamily: "Jost",
  fontWeight: 400,
  fontSize: "0.7rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
  color: "var(--color-taupe-light)",
  display: "block",
  marginBottom: "0.25rem",
};

export default function ProfitabilityPanel({ retreatId }: { retreatId: string }) {
  const [hotelBuyout, setHotelBuyout] = useState("");
  const [foodBudget, setFoodBudget] = useState("");
  const [decorBudget, setDecorBudget] = useState("");
  const [miscBudget, setMiscBudget] = useState("");
  const [notes, setNotes] = useState("");
  const [facilitators, setFacilitators] = useState<Facilitator[]>([{ name: "", cost: 0 }]);
  const [profitability, setProfitability] = useState<Profitability | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/admin/retreats/${retreatId}/budget`)
      .then((r) => r.json())
      .then(({ budget }) => {
        if (!budget) return;
        setHotelBuyout(String(budget.hotelBuyout / 100));
        setFoodBudget(String(budget.foodBudget / 100));
        setDecorBudget(String(budget.decorBudget / 100));
        setMiscBudget(String(budget.miscBudget / 100));
        setNotes(budget.notes ?? "");
        setFacilitators(
          budget.facilitatorCosts.length > 0
            ? budget.facilitatorCosts.map((f: Facilitator) => ({ name: f.name, cost: f.cost / 100 }))
            : [{ name: "", cost: 0 }]
        );
      });

    fetch(`/api/admin/retreats/${retreatId}/profitability`)
      .then((r) => r.json())
      .then(({ profitability }) => { if (profitability) setProfitability(profitability); });
  }, [retreatId]);

  const toAgorot = (s: string) => Math.round(parseFloat(s || "0") * 100);

  const refreshProfitability = useCallback(() => {
    fetch(`/api/admin/retreats/${retreatId}/profitability`)
      .then((r) => r.json())
      .then(({ profitability }) => { if (profitability) setProfitability(profitability); });
  }, [retreatId]);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/retreats/${retreatId}/budget`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelBuyout: toAgorot(hotelBuyout),
          foodBudget: toAgorot(foodBudget),
          decorBudget: toAgorot(decorBudget),
          miscBudget: toAgorot(miscBudget),
          notes: notes || null,
          facilitatorCosts: facilitators
            .filter((f) => f.name.trim())
            .map((f) => ({ name: f.name, cost: Math.round(Number(f.cost) * 100) })),
        }),
      });
      if (!res.ok) throw new Error("Save failed");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      refreshProfitability();
    } catch {
      setError("Failed to save budget.");
    } finally {
      setSaving(false);
    }
  };

  const addFacilitator = () => setFacilitators((prev) => [...prev, { name: "", cost: 0 }]);
  const removeFacilitator = (i: number) => setFacilitators((prev) => prev.filter((_, idx) => idx !== i));
  const updateFacilitator = (i: number, field: "name" | "cost", value: string) => {
    setFacilitators((prev) =>
      prev.map((f, idx) => (idx === i ? { ...f, [field]: field === "cost" ? Number(value) : value } : f))
    );
  };

  const totalFixed =
    toAgorot(hotelBuyout) +
    toAgorot(foodBudget) +
    toAgorot(decorBudget) +
    toAgorot(miscBudget) +
    facilitators.filter((f) => f.name.trim()).reduce((s, f) => s + Math.round(Number(f.cost) * 100), 0);

  return (
    <div>
      <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "1.5rem", color: "var(--color-espresso)", marginBottom: "1.5rem" }}>
        Budget & Profitability
      </h2>

      {/* Budget Inputs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem 2rem", marginBottom: "2rem" }}>
        <div>
          <label style={labelStyle}>Hotel Buyout (₪)</label>
          <input style={inputStyle} type="number" min="0" value={hotelBuyout} onChange={(e) => setHotelBuyout(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label style={labelStyle}>Approx. Food Costs (₪)</label>
          <input style={inputStyle} type="number" min="0" value={foodBudget} onChange={(e) => setFoodBudget(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label style={labelStyle}>Decor Budget (₪)</label>
          <input style={inputStyle} type="number" min="0" value={decorBudget} onChange={(e) => setDecorBudget(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label style={labelStyle}>Miscellaneous (₪)</label>
          <input style={inputStyle} type="number" min="0" value={miscBudget} onChange={(e) => setMiscBudget(e.target.value)} placeholder="0" />
        </div>
      </div>

      {/* Facilitators */}
      <div style={{ marginBottom: "2rem" }}>
        <label style={labelStyle}>Facilitators</label>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.5rem" }}>
          {facilitators.map((f, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: "1rem", alignItems: "center" }}>
              <input
                style={inputStyle}
                type="text"
                value={f.name}
                onChange={(e) => updateFacilitator(i, "name", e.target.value)}
                placeholder="Facilitator name"
              />
              <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                <span style={{ fontFamily: "Jost", fontSize: "0.875rem", color: "var(--color-taupe-light)" }}>₪</span>
                <input
                  style={{ ...inputStyle, width: "120px" }}
                  type="number"
                  min="0"
                  value={f.cost}
                  onChange={(e) => updateFacilitator(i, "cost", e.target.value)}
                  placeholder="0"
                />
              </div>
              {facilitators.length > 1 && (
                <button onClick={() => removeFacilitator(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-taupe-light)", fontSize: "1.1rem", lineHeight: 1 }}>×</button>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={addFacilitator}
          style={{ marginTop: "0.75rem", background: "none", border: "none", cursor: "pointer", fontFamily: "Jost", fontSize: "0.75rem", letterSpacing: "0.1em", color: "var(--color-taupe-light)", textTransform: "uppercase" as const, padding: 0 }}
        >
          + Add Facilitator
        </button>
      </div>

      {/* Notes */}
      <div style={{ marginBottom: "2rem" }}>
        <label style={labelStyle}>Notes</label>
        <textarea
          style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any additional budget notes..."
        />
      </div>

      {/* Total fixed costs preview */}
      <div style={{ padding: "1rem 1.25rem", background: "rgba(184,144,128,0.06)", borderLeft: "2px solid rgba(184,144,128,0.3)", marginBottom: "2rem" }}>
        <p style={{ fontFamily: "Jost", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--color-taupe-light)", marginBottom: "0.25rem" }}>Total Estimated Fixed Costs</p>
        <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.75rem", fontWeight: 300, color: "var(--color-espresso)" }}>{ils(totalFixed)}</p>
      </div>

      {/* Save Button */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
        <button
          onClick={handleSave}
          disabled={saving}
          style={{ fontFamily: "Jost", fontWeight: 400, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, background: "var(--color-espresso)", color: "white", border: "none", padding: "0.75rem 1.75rem", cursor: saving ? "not-allowed" : "pointer", opacity: saving ? 0.6 : 1 }}
        >
          {saving ? "Saving..." : "Save Budget"}
        </button>
        {saved && <span style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#5a7a5a" }}>Saved</span>}
        {error && <span style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#c0392b" }}>{error}</span>}
      </div>

      {/* Profitability Breakdown */}
      {profitability && (
        <div>
          <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "1.2rem", color: "var(--color-espresso)", marginBottom: "1.5rem", borderTop: "1px solid rgba(184,144,128,0.2)", paddingTop: "2rem" }}>
            Profitability Analysis
          </h3>

          {/* Break-even callout */}
          {profitability.overallBreakEven !== null && (
            <div style={{ padding: "1.25rem 1.5rem", background: "rgba(184,144,128,0.08)", border: "1px solid rgba(184,144,128,0.25)", marginBottom: "2rem" }}>
              <p style={{ fontFamily: "Jost", fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, color: "var(--color-taupe-light)", marginBottom: "0.5rem" }}>Break-even Point</p>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "2rem", fontWeight: 300, color: "var(--color-espresso)", margin: 0 }}>
                {profitability.overallBreakEven} <span style={{ fontSize: "1rem" }}>registrations needed</span>
              </p>
              <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "var(--color-taupe-light)", marginTop: "0.25rem" }}>
                {profitability.confirmedRegistrations} confirmed · {profitability.totalCapacity} total capacity
              </p>
              {profitability.confirmedRegistrations >= profitability.overallBreakEven ? (
                <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#5a7a5a", marginTop: "0.5rem", fontWeight: 500 }}>✓ Break-even reached</p>
              ) : (
                <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#c0763a", marginTop: "0.5rem" }}>
                  {profitability.overallBreakEven - profitability.confirmedRegistrations} more registrations to break even
                </p>
              )}
            </div>
          )}

          {/* Revenue & Profit grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
            {[
              { label: "Fixed Budget", value: profitability.fixedCosts, note: "estimated" },
              { label: "Actual Expenses", value: profitability.actualExpenses, note: "logged" },
              { label: "Confirmed Revenue", value: profitability.confirmedRevenue, note: `${profitability.confirmedRegistrations} registrations` },
              { label: "Full Revenue (sold out)", value: profitability.fullRevenue, note: `${profitability.totalCapacity} spots` },
              { label: "Current P/L", value: profitability.currentProfit, note: "confirmed − budget", highlight: true },
              { label: "Projected P/L (sold out)", value: profitability.projectedProfit, note: "full − budget", highlight: true },
            ].map((item) => (
              <div key={item.label} style={{ padding: "1rem", background: "rgba(184,144,128,0.04)", border: "1px solid rgba(184,144,128,0.15)" }}>
                <p style={{ fontFamily: "Jost", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase" as const, color: "var(--color-taupe-light)", marginBottom: "0.25rem" }}>{item.label}</p>
                <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.5rem", fontWeight: 300, color: item.highlight ? (item.value >= 0 ? "#5a7a5a" : "#c0392b") : "var(--color-espresso)", margin: 0 }}>
                  {ils(item.value)}
                </p>
                <p style={{ fontFamily: "Jost", fontSize: "0.72rem", color: "var(--color-taupe-light)", marginTop: "0.15rem" }}>{item.note}</p>
              </div>
            ))}
          </div>

          {/* Per-package breakdown */}
          {profitability.packageBreakdown.length > 0 && (
            <div>
              <p style={{ fontFamily: "Jost", fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, color: "var(--color-taupe-light)", marginBottom: "1rem" }}>Package Breakdown</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {profitability.packageBreakdown.map((pkg) => (
                  <div key={pkg.id} style={{ display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: "1rem", alignItems: "center", padding: "0.75rem 1rem", background: "rgba(184,144,128,0.04)", border: "1px solid rgba(184,144,128,0.12)" }}>
                    <div>
                      <p style={{ fontFamily: "Jost", fontSize: "0.875rem", color: "var(--color-espresso)", margin: 0 }}>{pkg.name}</p>
                      <p style={{ fontFamily: "Jost", fontSize: "0.75rem", color: "var(--color-taupe-light)", margin: 0 }}>{ils(pkg.fullPrice)} per person</p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontFamily: "Jost", fontSize: "0.68rem", letterSpacing: "0.1em", color: "var(--color-taupe-light)", textTransform: "uppercase" as const, margin: 0 }}>Registered</p>
                      <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.25rem", fontWeight: 300, color: "var(--color-espresso)", margin: 0 }}>{pkg.registered}/{pkg.capacity}</p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontFamily: "Jost", fontSize: "0.68rem", letterSpacing: "0.1em", color: "var(--color-taupe-light)", textTransform: "uppercase" as const, margin: 0 }}>Break-even</p>
                      <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.25rem", fontWeight: 300, color: "var(--color-espresso)", margin: 0 }}>
                        {pkg.breakEvenCount !== null ? `${pkg.breakEvenCount} spots` : "—"}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontFamily: "Jost", fontSize: "0.68rem", letterSpacing: "0.1em", color: "var(--color-taupe-light)", textTransform: "uppercase" as const, margin: 0 }}>Full Revenue</p>
                      <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.25rem", fontWeight: 300, color: "var(--color-espresso)", margin: 0 }}>{ils(pkg.fullPrice * pkg.capacity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
