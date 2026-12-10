import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { HOME_CONTENT_FIELDS } from "@/lib/home-content-fields";
import { getWhisperMode } from "@/lib/site-settings";
import ContentForm from "./ContentForm";

export default async function AdminContentPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const [storedItems, whisperMode] = await Promise.all([
    prisma.siteContent.findMany({
      where: { key: { in: HOME_CONTENT_FIELDS.map((field) => field.key) } },
      select: { key: true, value: true },
    }),
    getWhisperMode(),
  ]);
  const storedValues = Object.fromEntries(
    storedItems.map((item) => [item.key, item.value])
  );
  const items = HOME_CONTENT_FIELDS.map((field) => ({
    ...field,
    value: storedValues[field.key] ?? field.defaultValue,
  }));

  return (
    <div className="max-w-[900px] mx-auto px-6 py-10">
      <div className="mb-8">
        <h1
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "2.25rem", color: "var(--color-espresso)", marginBottom: "0.5rem" }}
        >
          Site Content
        </h1>
        <p style={{ fontFamily: "Jost", fontWeight: 300, fontSize: "0.875rem", color: "var(--color-taupe-light)" }}>
          Edit the words on the homepage without changing its typography or layout.
        </p>
      </div>
      <ContentForm items={items} initialWhisperMode={whisperMode} />
    </div>
  );
}
