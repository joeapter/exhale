/**
 * Emits a JSON-LD block. Server-only — never pass user input through this
 * without escaping, since it renders unescaped into a <script> tag.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify handles quoting; "<" is escaped so a stray "</script>"
      // inside any string value cannot break out of the tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
