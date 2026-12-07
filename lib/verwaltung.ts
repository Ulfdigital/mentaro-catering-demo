// Demo-Verwaltung: Beispielbestellungen + die im Browser gerade aufgegebene Bestellung.
// Alles nur im Arbeitsspeicher der geöffneten Seite – nichts wird gespeichert.
import {MENU, PACKAGES} from './menu.ts';
import {calculate, lineQuantity} from './pricing.ts';

export type Status = 'neu' | 'bestaetigt' | 'vorbereitung' | 'geliefert' | 'storniert';
export const STATUS_TEXT: Record<Status, string> = {neu: 'Neu', bestaetigt: 'Bestätigt', vorbereitung: 'In Vorbereitung', geliefert: 'Geliefert', storniert: 'Storniert'};

export type Kontakt = {name: string; company: string; email: string; phone: string; street: string; city: string; notes: string};
export type Bestellung = {
 number: string; occasion: string; date: string; time: string; guests: number; zip: string;
 packageId: string | null; items: Record<string, number>; delivery: 'lieferung' | 'abholung';
 contact: Kontakt; status: Status; eigene?: boolean;
};

function tag(heute: Date, plus: number) {
 const d = new Date(heute); d.setDate(d.getDate() + plus);
 return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const k = (name: string, company: string, street: string, notes = ''): Kontakt => ({name, company, email: 'beispiel@example.com', phone: '01234 567890', street, city: 'Musterstadt', notes});

export function beispielBestellungen(heute = new Date()): Bestellung[] {
 const j = heute.getFullYear();
 return [
  {number: `DEMO-${j}-1041`, occasion: 'Weihnachtsfeier', date: tag(heute, 2), time: '18:30', guests: 80, zip: '12345', packageId: 'festbuffet', items: {kaffee: 80}, delivery: 'lieferung', contact: k('Erika Musterfrau', 'Musterfirma GmbH', 'Beispielweg 5', 'Aufbau im 2. OG, Aufzug vorhanden. 6 Gäste vegan.'), status: 'bestaetigt'},
  {number: `DEMO-${j}-1042`, occasion: 'Business-Lunch', date: tag(heute, 2), time: '12:00', guests: 25, zip: '12347', packageId: 'business-lunch', items: {saft: 20}, delivery: 'lieferung', contact: k('Max Beispiel', 'Agentur Beispiel', 'Musterallee 12', 'Bitte bis 11:45 aufgebaut.'), status: 'neu'},
  {number: `DEMO-${j}-1043`, occasion: 'Geburtstag', date: tag(heute, 3), time: '15:00', guests: 30, zip: '12349', packageId: null, items: {crostini: 60, wraps: 40, salat: 1, tiramisu: 1, wasser: 30}, delivery: 'abholung', contact: k('Familie Muster', '', '', 'Abholung durch Herrn Muster.'), status: 'neu'},
  {number: `DEMO-${j}-1044`, occasion: 'Empfang', date: tag(heute, 5), time: '19:00', guests: 120, zip: '12345', packageId: 'empfang', items: {wasser: 100, saft: 60}, delivery: 'lieferung', contact: k('Dr. Paula Probe', 'Musterstadt-Museum', 'Am Markt 1', 'Vernissage, Stehtische vorhanden.'), status: 'bestaetigt'},
  {number: `DEMO-${j}-1039`, occasion: 'Seminar', date: tag(heute, -1), time: '09:00', guests: 18, zip: '12345', packageId: 'business-lunch', items: {kaffee: 36}, delivery: 'lieferung', contact: k('Tom Test', 'Testschule e. V.', 'Schulstraße 3'), status: 'geliefert'}
 ];
}

// Speicher der geöffneten Seite (bleibt beim Wechsel zwischen den Seiten erhalten, weg beim Neuladen)
let speicher: Bestellung[] | null = null;
export function alleBestellungen(): Bestellung[] {
 if (!speicher) speicher = beispielBestellungen();
 return speicher;
}
export function eigeneBestellungHinzufuegen(b: Bestellung) {
 const alle = alleBestellungen();
 speicher = [{...b, eigene: true}, ...alle.filter(x => x.number !== b.number)];
}
export function statusSetzen(number: string, status: Status) {
 speicher = alleBestellungen().map(b => b.number === number ? {...b, status} : b);
 return speicher;
}

export const summe = (b: Bestellung) => calculate({guests: b.guests, packageId: b.packageId, items: b.items, delivery: b.delivery});

/** Küchenliste: was an einem Tag insgesamt vorbereitet werden muss */
export function kuechenliste(bestellungen: Bestellung[]) {
 const liste = new Map<string, {menge: number; einheit: string}>();
 const dazu = (name: string, menge: number, einheit: string) => {
  const alt = liste.get(name); liste.set(name, {menge: (alt?.menge || 0) + menge, einheit});
 };
 for (const b of bestellungen) {
  if (b.status === 'storniert') continue;
  const pkg = PACKAGES.find(p => p.id === b.packageId);
  if (pkg) dazu(`Paket ${pkg.name}`, b.guests, 'Personen');
  for (const [id, q] of Object.entries(b.items)) {
   const item = MENU.find(m => m.id === id);
   if (item && q > 0) dazu(item.name, lineQuantity(item, q, b.guests), item.unit === 'person' ? 'Portionen' : 'Stück');
  }
 }
 return [...liste.entries()].map(([name, v]) => ({name, ...v})).sort((a, b) => a.name.localeCompare(b.name, 'de'));
}
