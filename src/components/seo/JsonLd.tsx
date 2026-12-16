import { safeJsonLdStringify } from "@/lib/seo/jsonld";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured JSON-LD metadata using a safely escaped payload.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Payload is JSON-serialized and escaped against `<`, `>`, `&`, U+2028, U+2029.
      dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(data) }}
    />
  );
}
