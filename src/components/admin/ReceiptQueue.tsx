"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface Receipt {
  id: string;
  imageUrl: string;
  notes: string | null;
  status: string;
  uploadedAt: string;
  expense: null | {
    id: string;
    description: string;
    amount: number;
    retreat: null | { id: string; title: string };
  };
}

interface RetreatOption {
  id: string;
  title: string;
}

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

const inputStyle = {
  fontFamily: "Jost",
  fontWeight: 300,
  fontSize: "0.875rem",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(184,144,128,0.45)",
  color: "var(--color-espresso)",
  padding: "0.4rem 0",
  width: "100%",
  outline: "none",
};

const CATEGORIES = ["Accommodation", "Food & Drink", "Decor", "Marketing", "Transport", "Facilitator", "Admin", "Other"];

export default function ReceiptQueue({ retreats }: { retreats: RetreatOption[] }) {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeReceipt, setActiveReceipt] = useState<Receipt | null>(null);
  const [form, setForm] = useState({ description: "", amount: "", category: "", date: new Date().toISOString().split("T")[0], retreatId: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/receipts?status=UNREVIEWED")
      .then((r) => r.json())
      .then(({ receipts }) => { setReceipts(receipts ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const openReceipt = (r: Receipt) => {
    setActiveReceipt(r);
    setForm({ description: r.notes ?? "", amount: "", category: "", date: new Date().toISOString().split("T")[0], retreatId: "", notes: "" });
    setError("");
  };

  const dismiss = async (id: string) => {
    await fetch(`/api/admin/receipts/${id}/dismiss`, { method: "POST" });
    setActiveReceipt(null);
    load();
  };

  const allocate = async () => {
    if (!activeReceipt) return;
    if (!form.description || !form.amount) { setError("Description and amount are required."); return; }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/receipts/${activeReceipt.id}/allocate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: form.description,
          amount: Math.round(parseFloat(form.amount) * 100),
          category: form.category || null,
          date: form.date,
          retreatId: form.retreatId || null,
          notes: form.notes || null,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setActiveReceipt(null);
      load();
    } catch {
      setError("Failed to allocate expense.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p style={{ fontFamily: "Jost", fontSize: "0.875rem", color: "var(--color-taupe-light)" }}>Loading receipt queue...</p>;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
        <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "1.5rem", color: "var(--color-espresso)" }}>
          Receipt Queue
          {receipts.length > 0 && (
            <span style={{ fontFamily: "Jost", fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.1em", background: "rgba(192,118,58,0.15)", color: "#c0763a", padding: "0.2rem 0.6rem", marginLeft: "0.75rem", verticalAlign: "middle" }}>
              {receipts.length} pending
            </span>
          )}
        </h2>
      </div>

      {receipts.length === 0 ? (
        <p style={{ fontFamily: "Jost", fontSize: "0.875rem", color: "var(--color-taupe-light)" }}>No pending receipts.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1rem" }}>
          {receipts.map((r) => (
            <button
              key={r.id}
              onClick={() => openReceipt(r)}
              style={{ cursor: "pointer", background: "none", border: "1px solid rgba(184,144,128,0.25)", padding: 0, textAlign: "left", transition: "border-color 0.2s" }}
            >
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", background: "#f5f0ea", overflow: "hidden" }}>
                <Image src={r.imageUrl} alt="Receipt" fill style={{ objectFit: "cover" }} sizes="200px" />
              </div>
              <div style={{ padding: "0.5rem 0.75rem" }}>
                <p style={{ fontFamily: "Jost", fontSize: "0.7rem", letterSpacing: "0.08em", color: "var(--color-taupe-light)", margin: 0 }}>
                  {new Date(r.uploadedAt).toLocaleDateString()}
                </p>
                {r.notes && (
                  <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "var(--color-espresso)", margin: "0.2rem 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {r.notes}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      {activeReceipt && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
          onClick={(e) => { if (e.target === e.currentTarget) setActiveReceipt(null); }}
        >
          <div style={{ background: "white", width: "100%", maxWidth: "800px", maxHeight: "90vh", overflow: "auto", padding: "2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
              {/* Receipt image */}
              <div>
                <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", background: "#f5f0ea", overflow: "hidden" }}>
                  <Image src={activeReceipt.imageUrl} alt="Receipt" fill style={{ objectFit: "contain" }} sizes="400px" />
                </div>
                {activeReceipt.notes && (
                  <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "var(--color-taupe-light)", marginTop: "0.5rem" }}>{activeReceipt.notes}</p>
                )}
                <p style={{ fontFamily: "Jost", fontSize: "0.75rem", color: "var(--color-taupe-light)", marginTop: "0.25rem" }}>
                  Uploaded {new Date(activeReceipt.uploadedAt).toLocaleString()}
                </p>
              </div>

              {/* Entry form */}
              <div>
                <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "1.25rem", color: "var(--color-espresso)", marginBottom: "1.5rem" }}>Enter Expense</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div>
                    <label style={labelStyle}>Description *</label>
                    <input style={inputStyle} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="What was this for?" />
                  </div>
                  <div>
                    <label style={labelStyle}>Amount (₪) *</label>
                    <input style={inputStyle} type="number" min="0" step="0.01" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} placeholder="0.00" />
                  </div>
                  <div>
                    <label style={labelStyle}>Category</label>
                    <select style={{ ...inputStyle, cursor: "pointer" }} value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                      <option value="">— Select —</option>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Date</label>
                    <input style={inputStyle} type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Allocate to Retreat</label>
                    <select style={{ ...inputStyle, cursor: "pointer" }} value={form.retreatId} onChange={(e) => setForm((f) => ({ ...f, retreatId: e.target.value }))}>
                      <option value="">— General / Business —</option>
                      {retreats.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Notes</label>
                    <input style={inputStyle} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Optional notes" />
                  </div>
                </div>

                {error && <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#c0392b", marginTop: "1rem" }}>{error}</p>}

                <div style={{ display: "flex", gap: "0.75rem", marginTop: "2rem" }}>
                  <button
                    onClick={allocate}
                    disabled={submitting}
                    style={{ flex: 1, fontFamily: "Jost", fontWeight: 400, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, background: "var(--color-espresso)", color: "white", border: "none", padding: "0.75rem 1.25rem", cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? 0.6 : 1 }}
                  >
                    {submitting ? "Saving..." : "Allocate Expense"}
                  </button>
                  <button
                    onClick={() => dismiss(activeReceipt.id)}
                    style={{ fontFamily: "Jost", fontWeight: 400, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, background: "none", color: "var(--color-taupe-light)", border: "1px solid rgba(184,144,128,0.4)", padding: "0.75rem 1rem", cursor: "pointer" }}
                  >
                    Dismiss
                  </button>
                  <button
                    onClick={() => setActiveReceipt(null)}
                    style={{ fontFamily: "Jost", fontSize: "0.75rem", color: "var(--color-taupe-light)", background: "none", border: "none", cursor: "pointer" }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
