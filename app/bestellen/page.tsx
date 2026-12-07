import {Bestellung} from '@/components/bestellung';
import {MENU, PACKAGES} from '@/lib/menu.ts';

export const metadata = {title: 'Online bestellen'};

export default async function BestellenPage({searchParams}: {searchParams: Promise<{paket?: string; gaeste?: string; gericht?: string}>}) {
 const sp = await searchParams;
 const paket = PACKAGES.some(p => p.id === sp.paket) ? String(sp.paket) : null;
 const g = Number(sp.gaeste);
 const gericht = MENU.some(m => m.id === sp.gericht) ? String(sp.gericht) : null;
 return <section className="abschnitt"><div className="wrap">
  <Bestellung initialPackage={paket} initialGuests={Number.isInteger(g) && g >= 10 && g <= 500 ? g : null} initialItem={gericht}/>
 </div></section>;
}
