// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';


// Tabellen: in einen fokussierbaren Bereich packen (Tastatur-Scrollen) und jede Zelle mit ihrer Spaltenüberschrift
// beschriften (data-label), damit sie auf schmalen Bildschirmen als Karte pro Zeile dargestellt werden kann.
// Die ARIA-Rollen halten die Tabellensemantik, auch wenn das CSS die Tabelle in Blöcke umbaut.
function rehypeTabellen() {
	const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
	const elemente = (n, name) => (n.children || []).filter((k) => k.type === 'element' && k.tagName === name);
	const beschriften = (tabelle) => {
		const kopf = elemente(tabelle, 'thead')[0];
		const labels = kopf ? elemente(elemente(kopf, 'tr')[0] || { children: [] }, 'th').map((th) => text(th).trim()) : [];
		tabelle.properties = { ...tabelle.properties, role: 'table' };
		for (const gruppe of [...elemente(tabelle, 'thead'), ...elemente(tabelle, 'tbody')]) {
			gruppe.properties = { ...gruppe.properties, role: 'rowgroup' };
			for (const zeile of elemente(gruppe, 'tr')) {
				zeile.properties = { ...zeile.properties, role: 'row' };
				(zeile.children || []).filter((z) => z.type === 'element').forEach((zelle, i) => {
					const istKopf = zelle.tagName === 'th';
					zelle.properties = { ...zelle.properties, role: istKopf ? 'columnheader' : 'cell' };
					if (!istKopf && labels[i]) zelle.properties.dataLabel = labels[i];
				});
			}
		}
	};
	const walk = (node) => {
		if (!node.children) return;
		let letzteUeberschrift = '';
		node.children = node.children.map((k) => {
			if (k.type === 'element' && /^h[1-6]$/.test(k.tagName)) letzteUeberschrift = text(k).trim();
			if (k.type === 'element' && k.tagName === 'table') {
				beschriften(k);
				const label = (letzteUeberschrift ? letzteUeberschrift + ': ' : '') + 'Vergleichstabelle';
				return { type: 'element', tagName: 'div', properties: { className: ['tabelle'], tabindex: 0, role: 'region', ariaLabel: label }, children: [k] };
			}
			walk(k);
			return k;
		});
	};
	return (tree) => walk(tree);
}

// Externe Links im Fließtext: neuer Tab; Werbelinks (Amazon, Awin) zusätzlich rel="sponsored".
function rehypeWerbelinks() {
	const walk = (n) => {
		if (n.type === 'element' && n.tagName === 'a' && /^https:\/\/(www\.)?(amazon\.de|awin1\.com)\//.test(String(n.properties?.href || ''))) {
			n.properties = { ...n.properties, rel: ['sponsored', 'noopener'], target: '_blank' };
		} else if (n.type === 'element' && n.tagName === 'a' && /^https?:\/\//.test(String(n.properties?.href || ''))) {
			n.properties = { ...n.properties, rel: ['noopener'], target: '_blank' };
		}
		(n.children || []).forEach(walk);
	};
	return (tree) => walk(tree);
}

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	markdown: { rehypePlugins: [rehypeTabellen, rehypeWerbelinks] },
	integrations: [mdx(), sitemap()],
});
