// Preisberechnung der Demo-Bestellung (reine Funktionen, im Browser und auf dem Server gleich).
import {MENU, PACKAGES, type MenuItem} from './menu.ts';

export const RULES = {
 minGuests: 10,
 maxGuests: 500,
 minOrderCents: 25000,
 leadTimeHours: 48,
 deliveryFeeCents: 2900,
 /** Liefergebiet der Demo: Postleitzahlen 10000–14999. */
 deliveryZip: /^1[0-4]\d{3}$/,
 vatRate: 0.07
} as const;

export type OrderSelection = {guests: number; packageId: string | null; items: Record<string, number>; delivery: 'lieferung' | 'abholung'};
export type Line = {label: string; detail: string; cents: number};

/** Menge einer Position: bei „je Person“ automatisch Gästezahl, bei „je Stück“ die gewählte Stückzahl. */
export function lineQuantity(item: MenuItem, chosen: number, guests: number) {
 if (chosen <= 0) return 0;
 return item.unit === 'person' ? guests : Math.round(chosen);
}

export function calculate(sel: OrderSelection) {
 const guests = Math.max(0, Math.round(sel.guests || 0));
 const lines: Line[] = [];
 const pkg = PACKAGES.find(p => p.id === sel.packageId) || null;
 if (pkg) lines.push({label: pkg.name, detail: `${guests} × ${euro(pkg.pricePerPersonCents)}`, cents: pkg.pricePerPersonCents * guests});
 for (const item of MENU) {
  const q = lineQuantity(item, sel.items[item.id] || 0, guests);
  if (q > 0) lines.push({label: item.name, detail: `${q} × ${euro(item.priceCents)}`, cents: item.priceCents * q});
 }
 const foodCents = lines.reduce((s, l) => s + l.cents, 0);
 const deliveryCents = sel.delivery === 'lieferung' && foodCents > 0 ? RULES.deliveryFeeCents : 0;
 const totalCents = foodCents + deliveryCents;
 const vatCents = Math.round(totalCents - totalCents / (1 + RULES.vatRate));
 const problems: string[] = [];
 if (guests < RULES.minGuests) problems.push(`Bitte mindestens ${RULES.minGuests} Gäste angeben.`);
 if (guests > RULES.maxGuests) problems.push(`Für mehr als ${RULES.maxGuests} Gäste erstellen wir gern ein persönliches Angebot.`);
 if (pkg && guests < pkg.minGuests) problems.push(`Das Paket „${pkg.name}“ gibt es ab ${pkg.minGuests} Gästen.`);
 if (foodCents === 0) problems.push('Bitte ein Paket oder mindestens ein Gericht auswählen.');
 else if (foodCents < RULES.minOrderCents) problems.push(`Der Mindestbestellwert beträgt ${euro(RULES.minOrderCents)} (noch ${euro(RULES.minOrderCents - foodCents)}).`);
 return {guests, lines, foodCents, deliveryCents, totalCents, vatCents, perGuestCents: guests ? Math.round(totalCents / guests) : 0, problems};
}

/** Frühester Liefertermin (48 Stunden Vorlauf), als JJJJ-MM-TT. */
export function earliestDate(now = new Date()) {
 const d = new Date(now.getTime() + RULES.leadTimeHours * 3600 * 1000);
 return d.toISOString().slice(0, 10);
}

export function inDeliveryArea(zip: string) {return RULES.deliveryZip.test(zip.trim());}

export function euro(cents: number) {
 return (cents / 100).toLocaleString('de-DE', {style: 'currency', currency: 'EUR'});
}
