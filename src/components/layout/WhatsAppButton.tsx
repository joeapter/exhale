"use client";

import Image from "next/image";

const PHONE = "972587280062";
const MESSAGE = "Hi! I came across EXHALE and I'd love to learn more.";
const HREF = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{
        position: "fixed",
        bottom: "1.75rem",
        right: "1.75rem",
        zIndex: 60,
        width: 56,
        height: 56,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--color-linen)",
        boxShadow: "var(--shadow-soft)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.08)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 20px 48px rgba(31,33,24,0.14)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "var(--shadow-soft)";
      }}
    >
      <Image
        src="/assets/whatsapp logo.png"
        alt="WhatsApp"
        width={34}
        height={34}
        className="object-contain"
      />
    </a>
  );
}
