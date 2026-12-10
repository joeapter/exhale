import MailingListForm from "@/components/layout/MailingListForm";

export default function HomeWhisperWaitlist({ title }: { title: string }) {
  return (
    <section
      style={{
        background: "var(--color-linen)",
        paddingTop: "var(--section-sm)",
        paddingBottom: "var(--section-sm)",
        borderBottom: "1px solid var(--border-warm)",
      }}
    >
      <div
        className="max-w-[1180px] mx-auto grid gap-8 md:grid-cols-12 md:items-end"
        style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
      >
        <div className="md:col-span-5">
          <p className="label-sm theme-text-clay mb-4">A quiet invitation</p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: 1.08,
              color: "var(--color-espresso)",
            }}
          >
            {title}
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <MailingListForm
            source="whisper-home"
            variant="light"
            submitLabel="Join Wait List"
          />
        </div>
      </div>
    </section>
  );
}
