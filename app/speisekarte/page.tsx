import Link from 'next/link';
import {Speisekarte} from '@/components/speisekarte';

export const metadata = {title: 'Speisekarte'};

export default function SpeisekartePage() {
 return <section className="abschnitt">
  <div className="wrap">
   <h1>Speisekarte</h1>
   <p>Alle Gerichte frisch zubereitet, mit Allergenkennzeichnung. Preise inklusive 7 % MwSt. Sie können Gerichte einzeln bestellen oder mit einem <Link href="/#pakete">Paket</Link> kombinieren.</p>
   <Speisekarte/>
   <p style={{marginTop: '2.5rem'}}><Link className="knopf" href="/bestellen">Zur Online-Bestellung</Link></p>
  </div>
 </section>;
}
