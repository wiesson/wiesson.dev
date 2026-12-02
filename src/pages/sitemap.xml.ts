import type { APIRoute } from "astro";

// Every page exists in German at the root and in English under /en (no trailing slash).
const pages = ["/", "/about", "/cv"];

const english = (path: string) => (path === "/" ? "/en" : `/en${path}`);

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const entries = pages.flatMap((path) =>
    [path, english(path)].map(
      (loc) => `  <url>
    <loc>${url(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="de" href="${url(path)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(english(path))}"/>
  </url>`,
    ),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
