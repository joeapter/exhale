"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { formatCurrency } from "@/lib/utils";

export default function CollectDepositPanel({
  registrationId,
  depositAmount,
  holdExpired,
}: {
  registrationId: string;
  depositAmount: number;
  holdExpired: boolean;
}) {
  const [link, setLink] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generateLink() {
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/admin/registrations/${registrationId}/deposit-link`, {
      method: "POST",
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Unable to create deposit link.");
      setLoading(false);
      return;
    }
    setLink(data.url);
    setQr(await QRCode.toDataURL(data.url, { width: 280, margin: 1 }));
    setLoading(false);
  }

  return (
    <div
      className="mt-5 p-5"
      style={{ background: "#FAF7F2", border: "1px solid rgba(228,216,201,0.8)" }}
    >
      <h2 className="label-sm text-[#9B8F84] mb-3">Collect Deposit</h2>

      {holdExpired && (
        <p
          className="mb-4 text-sm"
          style={{ fontFamily: "Jost", fontWeight: 300, color: "var(--color-taupe)" }}
        >
          The payment window expired and the spot was released. Generating a new link
          will re-hold a spot for 24 hours — only do this once you have confirmed
          availability with the guest.
        </p>
      )}

      <p
        className="mb-4 text-sm"
        style={{ fontFamily: "Jost", fontWeight: 300, color: "var(--color-taupe)" }}
      >
        Generate a 24-hour card payment link for the{" "}
        <strong style={{ fontWeight: 400, color: "var(--color-espresso)" }}>
          {formatCurrency(depositAmount)}
        </strong>{" "}
        deposit.
      </p>

      <button
        type="button"
        onClick={generateLink}
        disabled={loading}
        className="px-4 py-2.5 label-sm text-white disabled:opacity-60"
        style={{ background: "var(--color-espresso)" }}
      >
        {loading ? "Generating…" : "Generate deposit link"}
      </button>

      {link && (
        <div className="mt-5">
          <div className="flex flex-wrap gap-3">
            <a href={link} target="_blank" className="label-sm underline text-[#B89080]">
              Open payment page
            </a>
            <button
              type="button"
              className="label-sm underline text-[#9B8F84]"
              onClick={() => navigator.clipboard.writeText(link)}
            >
              Copy link
            </button>
          </div>
          {qr && <img src={qr} alt="Deposit payment QR" className="mt-4 w-44 h-44" />}
          <p
            className="mt-2"
            style={{ fontFamily: "Jost", fontWeight: 300, fontSize: "0.75rem", color: "var(--color-taupe-light)" }}
          >
            Link expires in 24 hours. Generating a new link will cancel this one.
          </p>
        </div>
      )}

      {error && (
        <p
          className="mt-3 text-sm"
          style={{ fontFamily: "Jost", fontWeight: 300, color: "#B05A3A" }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
