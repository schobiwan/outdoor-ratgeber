# Outdoor-Ratgeber – Arbeitsregeln für Claude

Statische Astro-Seite (Ratgeber mit Vergleichstabellen für Camping, Angeln, Jagdausrüstung ohne Waffen/Munition). Betreiber: Nico Schober, Antworten auf Deutsch, Anrede „Nico“.

- Nach jeder Änderung: `npm run build`, `npm test` (Seiten, axe hell/dunkel, Breiten 320–1280 px), bei Code-/Design-/Bildänderungen zusätzlich `npm run perf`. Barrierefreiheit WCAG AA, PageSpeed darf sich nie verschlechtern.
- Produktdaten nur aus Hersteller-/Händlerseiten, nie aus dem Gedächtnis. Keine Preise in Tabellen.
- Werbelinks mit * kennzeichnen. Provisionen und Programmbedingungen (Awin/Amazon) vor Veröffentlichung im Konto prüfen.
- Keine Cookies, kein Tracking. Nie Dateien von Nico löschen.
- Commit als Nico: `git -c user.name="Nico Schober" -c user.email="info@nicoschober.com" commit …`
- Domain in `astro.config.mjs` (`site`) ist noch Platzhalter.
