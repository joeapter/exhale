import type { Metadata } from "next";
import MailingListForm from "@/components/layout/MailingListForm";
import Nav from "@/components/layout/Nav";
import { getSiteTheme } from "@/lib/site-settings";

export const metadata: Metadata = {
  alternates: { canonical: "/subscribe" },
  title: "Subscribe",
  description: "Subscribe for news about upcoming EXHALE retreats.",
};

export default async function SubscribePage() {
  const theme = await getSiteTheme();

  return (
    <div data-theme={theme}>
      <Nav />
      <div className="h-[5.25rem]" style={{ background: "var(--color-linen)" }} aria-hidden />
      <main
        className="grain-overlay flex min-h-[calc(100vh-5.25rem)] items-center justify-center"
        style={{
          background: "var(--cta-bg)",
          padding: "var(--gutter)",
        }}
      >
        <section className="relative z-10 w-full max-w-2xl text-center">
          <p className="label-sm mb-4" style={{ color: "var(--cta-accent)" }}>Stay in the loop</p>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.75rem, 8vw, 5.5rem)",
              lineHeight: 1,
              color: "var(--cta-text)",
              marginBottom: "1.25rem",
            }}
          >
            Be the first to know.
          </h1>
          <p
            className="mx-auto mb-9 max-w-lg"
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
              lineHeight: 1.5,
              color: "var(--cta-text-muted)",
            }}
          >
            Subscribe for news about our next escape.
          </p>

          <div className="mx-auto max-w-xl text-left">
            <MailingListForm source="subscribe-page" />
          </div>
        </section>
      </main>
    </div>
  );
}
