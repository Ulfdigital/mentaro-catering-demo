import {calculate, earliestDate, inDeliveryArea, RULES} from '@/lib/pricing.ts';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Demo: Bestellung wird geprüft und mit Bestellnummer bestätigt, aber NICHT gespeichert und NICHT per E-Mail versendet.
export async function POST(request: Request) {
 if (Number(request.headers.get('content-length') || 0) > 10000) return Response.json({message: 'Eingabe zu groß.'}, {status: 413});
 const b = await request.json().catch(() => null) as Record<string, any> | null;
 if (!b) return Response.json({message: 'Ungültige Eingabe.'}, {status: 400});
 const guests = Number(b.guests), delivery = b.delivery === 'abholung' ? 'abholung' : 'lieferung';
 const items: Record<string, number> = {};
 if (b.items && typeof b.items === 'object') for (const [k, v] of Object.entries(b.items)) if (Number.isFinite(Number(v))) items[k] = Number(v);
 const calc = calculate({guests, packageId: typeof b.packageId === 'string' ? b.packageId : null, items, delivery});
 const problems = [...calc.problems];
 if (typeof b.date !== 'string' || b.date < earliestDate()) problems.push(`Bitte ein Datum frühestens in ${RULES.leadTimeHours} Stunden wählen.`);
 if (delivery === 'lieferung' && !inDeliveryArea(String(b.zip || ''))) problems.push('An diese Postleitzahl liefern wir nicht – bitte Abholung wählen.');
 const c = (b.contact || {}) as Record<string, string>;
 if (!String(c.name || '').trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(c.email || ''))) problems.push('Bitte Name und E-Mail-Adresse angeben.');
 if (problems.length) return Response.json({message: problems.join(' ')}, {status: 400});
 const number = 'DEMO-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
 return Response.json({number, totalCents: calc.totalCents});
}
