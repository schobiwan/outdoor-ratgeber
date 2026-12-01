// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';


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
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
