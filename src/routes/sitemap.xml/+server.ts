import { siteAddresses } from '#lib/data/ecosystem.js';

// El sitio es una sola página; el sitemap se genera en el build.
export const prerender = true;

export function GET() {
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url><loc>${siteAddresses(__ESSIA_BASE__).url}/</loc></url>
</urlset>
`;
	return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
