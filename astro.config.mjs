// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';


// Tabellen in einen fokussierbaren, scrollbaren Bereich packen (Barrierefreiheit: Tastatur-Scrollen auf schmalen Bildschirmen)
function rehypeTabellen() {
	const walk = (node) => {
		if (!node.children) return;
		node.children = node.children.map((k) => {
			if (k.type === 'element' && k.tagName === 'table') {
				return { type: 'element', tagName: 'div', properties: { className: ['tabelle'], tabindex: 0, role: 'region', ariaLabel: 'Vergleichstabelle, seitlich scrollbar' }, children: [k] };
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
