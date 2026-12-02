// Empfehlungen für die Startseite. Alle Angaben stammen aus den Ratgeber-Tabellen (Hersteller- und Händlerseiten).
// Sobald ein Partnerprogramm freigegeben ist, hier die Werbe-URL bei `affiliateUrl` eintragen:
// Der Knopf zeigt dann „Zum Angebot*“ und verlinkt mit rel="sponsored". Ohne URL führt er zum Ratgeber.
// Produktbild: nur die von Amazon (SiteStripe/PA-API) oder dem Awin-Händler ausdrücklich bereitgestellte Bild-URL eintragen,
// keine Kopien auf dem eigenen Server. Das Bild wird vom Händler-Server geladen (Referrer wird nicht gesendet).
// Amazon-Partner-Tag (PartnerNet). Produktlinks mit ASIN: amazonUrl, Produktsuche mit Tag: amazonSuche.
export const AMAZON_TAG = 'schobiwan-21';
export const amazonUrl = (asin: string) => `https://www.amazon.de/dp/${asin}?tag=${AMAZON_TAG}`;
export const amazonSuche = (suche: string) => `https://www.amazon.de/s?k=${encodeURIComponent(suche)}&tag=${AMAZON_TAG}`;

export interface Produkt {
	name: string;
	thema: string;
	fakten: [string, string][];
	passtWenn: string;
	ratgeber: string; // Slug des Ratgebers
	anker?: string; // Überschrift-ID der Vergleichstabelle im Ratgeber, Standard „vergleich“
	affiliateUrl?: string;
	bild?: { url: string; breite: number; hoehe: number };
}

export const produkte: Produkt[] = [
	{
		name: 'Vaude Mark UL 3P',
		thema: 'Zelt',
		fakten: [['Typ', 'Tunnelzelt, 3 Personen'], ['Gewicht', '2,9 kg'], ['Wassersäule', '3.000 mm']],
		passtWenn: 'du mit Rucksack oder Rad unterwegs bist und ein leichtes, windstabiles Zelt brauchst.',
		ratgeber: 'campingzelte-fuer-einsteiger',
		affiliateUrl: amazonSuche('Vaude Mark UL 3P'),
	},
	{
		name: 'Coleman Darwin 3',
		thema: 'Zelt',
		fakten: [['Typ', 'Kuppelzelt, 3 Personen'], ['Gewicht', '3,4 kg'], ['Wassersäule', '3.000 mm']],
		passtWenn: 'du mit dem Auto anreist und viel Platz für dich und dein Gepäck möchtest.',
		ratgeber: 'campingzelte-fuer-einsteiger',
		affiliateUrl: amazonSuche('Coleman Darwin 3'),
	},
	{
		name: 'Quechua Comfort 10 °C',
		thema: 'Schlafsack',
		fakten: [['Komforttemperatur', '10 °C'], ['Gewicht', '1.600 g'], ['Packmaß', '25 × 21 × 20 cm']],
		passtWenn: 'du im Frühling bis Herbst mit dem Auto campst und einen Schlafsack suchst, der sich mit einem gleichen Modell koppeln lässt.',
		ratgeber: 'schlafsaecke-fuer-einsteiger',
	},
	{
		name: 'Osprey Rook 65',
		thema: 'Rucksack',
		fakten: [['Volumen', '65 l'], ['Gewicht', '1.680 g'], ['Besonderheit', 'Schlafsackfach, verstellbarer Rücken']],
		passtWenn: 'du eine erste Tour über mehrere Tage mit Zelt planst.',
		ratgeber: 'wanderrucksaecke-fuer-einsteiger',
		affiliateUrl: amazonSuche('Osprey Rook 65'),
	},
	{
		name: 'Shimano FX XT 210 M',
		thema: 'Angelrute',
		fakten: [['Länge', '2,10 m, 2 Teile'], ['Wurfgewicht', '10–30 g'], ['Gewicht', '116 g']],
		passtWenn: 'du mit einer leichten Spinnrute auf Barsch, Forelle oder Zander angeln willst.',
		ratgeber: 'angelruten-fuer-einsteiger',
		affiliateUrl: amazonSuche('Shimano FX XT 210 M'),
	},
	{
		name: 'Vortex Diamondback HD 8x42',
		thema: 'Fernglas',
		fakten: [['Gewicht', '618 g'], ['Sehfeld auf 1.000 m', '130 m'], ['Naheinstellgrenze', '1,8 m']],
		passtWenn: 'du ein leichtes Allround-Glas für Ansitz und Naturbeobachtung suchst.',
		ratgeber: 'jagd-fernglaeser-und-bekleidung',
		anker: 'vergleich-ferngläser',
		affiliateUrl: amazonUrl('B07V3L3KFC'),
	},
];
