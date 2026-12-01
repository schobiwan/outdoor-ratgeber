// Einstellungen für die gemeinsamen Tests (Seitentest mit axe, Leistungsbudget) – aus dem Meereskompass übernommen.
export default {
  dist: '../../dist',
  perf: [
    { path: '', name: 'Startseite', kb: 150 },
    { path: 'blog/campingzelte-fuer-einsteiger/', name: 'Ratgeber', kb: 150 },
    { path: 'blog/', name: 'Übersicht', kb: 150 },
  ],
};
