import { SITE_URL } from '$lib/seo';

export const prerender = true;

const paths = ['/', '/studio'];

export function GET() {
	const today = new Date().toISOString().slice(0, 10);
	const urls = paths
		.map((p) => `\t<url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`)
		.join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
