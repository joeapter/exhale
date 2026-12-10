"use client";

import { useState } from "react";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  location: "",
  travellers: "1",
  room: "sharing",
  message: "",
};

const fieldStyle: React.CSSProperties = {
  fontFamily: "Jost, system-ui, sans-serif",
  fontWeight: 300,
  fontSize: "0.9375rem",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(243,220,192,0.35)",
  color: "#FAF3EA",
  padding: "0.625rem 0",
  width: "100%",
  outline: "none",
  borderRadius: 0,
};

const labelStyle: React.CSSProperties = {
  fontFamily: "Jost, system-ui, sans-serif",
  fontWeight: 400,
  fontSize: "0.68rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: "rgba(243,220,192,0.6)",
  display: "block",
  marginBottom: "0.25rem",
};

export default function MoroccoInterestForm({ retreatSlug, tripName }: { retreatSlug: string; tripName: string }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/retreat-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, travellers: Number(form.travellers), retreatSlug }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="py-12 text-center">
        <h3
          className="serif-italic"
          style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", color: "#FAF3EA", marginBottom: "1rem" }}
        >
          Shukran. Thank you.
        </h3>
        <p style={{ color: "rgba(243,220,192,0.75)", maxWidth: "40ch", margin: "0 auto" }}>
          You&apos;re on the priority list for {tripName}. We&apos;ll be in touch personally as
          soon as hotels and flights are confirmed.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <div className="grid sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="mi-first" style={labelStyle}>First name *</label>
          <input id="mi-first" name="firstName" required value={form.firstName} onChange={update} style={fieldStyle} />
        </div>
        <div>
          <label htmlFor="mi-last" style={labelStyle}>Last name *</label>
          <input id="mi-last" name="lastName" required value={form.lastName} onChange={update} style={fieldStyle} />
        </div>
        <div>
          <label htmlFor="mi-email" style={labelStyle}>Email *</label>
          <input id="mi-email" name="email" type="email" required value={form.email} onChange={update} style={fieldStyle} />
        </div>
        <div>
          <label htmlFor="mi-phone" style={labelStyle}>Phone / WhatsApp *</label>
          <input id="mi-phone" name="phone" type="tel" required value={form.phone} onChange={update} style={fieldStyle} />
        </div>
        <div>
          <label htmlFor="mi-location" style={labelStyle}>City & country</label>
          <input id="mi-location" name="location" value={form.location} onChange={update} style={fieldStyle} />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="mi-travellers" style={labelStyle}>Travellers</label>
            <select id="mi-travellers" name="travellers" value={form.travellers} onChange={update} style={fieldStyle}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} style={{ color: "#2B1D14" }}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="mi-room" style={labelStyle}>Room</label>
            <select id="mi-room" name="room" value={form.room} onChange={update} style={fieldStyle}>
              <option value="sharing" style={{ color: "#2B1D14" }}>Sharing</option>
              <option value="single" style={{ color: "#2B1D14" }}>Single</option>
              <option value="unsure" style={{ color: "#2B1D14" }}>Not sure yet</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="mi-message" style={labelStyle}>Anything we should know?</label>
        <textarea
          id="mi-message"
          name="message"
          rows={3}
          value={form.message}
          onChange={update}
          placeholder="Dietary needs, mobility, who you're travelling with…"
          style={{ ...fieldStyle, resize: "none" }}
        />
      </div>

      {status === "error" && (
        <p style={{ color: "#E9A57E", fontSize: "0.875rem" }}>
          Something went wrong. Please try again, or message us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-4 uppercase transition-colors duration-300 disabled:opacity-60 hover:bg-[#C99A5B]"
        style={{
          fontFamily: "Jost, system-ui, sans-serif",
          fontWeight: 400,
          fontSize: "0.75rem",
          letterSpacing: "0.2em",
          background: "#E2B67A",
          color: "#2B1D14",
          cursor: status === "loading" ? "not-allowed" : "pointer",
        }}
      >
        {status === "loading" ? "Sending…" : "Register priority interest"}
      </button>
      <p className="text-center" style={{ fontSize: "0.8125rem", color: "rgba(243,220,192,0.5)" }}>
        Free and non-binding. No payment is taken at this stage.
      </p>
    </form>
  );
}
