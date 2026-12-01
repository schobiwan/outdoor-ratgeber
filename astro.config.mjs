// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';


// Tabellen in einen fokussierbaren, scrollbaren Bereich packen (Barrierefreiheit: Tastatur-Scrollen auf schmalen Bildschirmen)
function rehypeTabellen() {
	const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
	const walk = (node) => {
		if (!node.children) return;
		let letzteUeberschrift = '';
		node.children = node.children.map((k) => {
			if (k.type === 'element' && /^h[1-6]$/.test(k.tagName)) letzteUeberschrift = text(k).trim();
			if (k.type === 'element' && k.tagName === 'table') {
				const label = (letzteUeberschrift ? letzteUeberschrift + ': ' : '') + 'Vergleichstabelle, seitlich scrollbar';
				return { type: 'element', tagName: 'div', properties: { className: ['tabelle'], tabindex: 0, role: 'region', ariaLabel: label }, children: [k] };
			}
			walk(k);
			return k;
		});
	};
	return (tree) => walk(tree);
}

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	markdown: { rehypePlugins: [rehypeTabellen] },
	integrations: [mdx(), sitemap()],
});
