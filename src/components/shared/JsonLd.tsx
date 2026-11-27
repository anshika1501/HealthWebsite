/**
 * JsonLd — renders a JSON-LD <script> tag for structured data.
 * Pass any valid schema.org object as `data`.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional safe JSON serialisation
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
