'use client';
import {useState} from 'react';
import Link from 'next/link';
import {PACKAGES} from '@/lib/menu.ts';
import {calculate, euro} from '@/lib/pricing.ts';

// Erkennungszeichen der Startseite: ein Bestellzettel, der sofort mitrechnet.
export function Schnellrechner() {
 const [guests, setGuests] = useState(40);
 const [pkg, setPkg] = useState('empfang');
 const p = PACKAGES.find(x => x.id === pkg)!;
 const r = calculate({guests, packageId: pkg, items: {}, delivery: 'lieferung'});
 const tooFew = guests < p.minGuests;
 return <div className="zettel" aria-labelledby="zettel-titel">
  <h2 id="zettel-titel">Ihr Bestellzettel</h2>
  <p className="kopfzeile">Rechnen Sie in Sekunden durch, was Ihr Anlass kostet.</p>
  <div className="schnellrechner">
   <label>Paket
    <select value={pkg} onChange={e => setPkg(e.target.value)}>{PACKAGES.map(x => <option key={x.id} value={x.id}>{x.name} – {euro(x.pricePerPersonCents)} p. P.</option>)}</select>
   </label>
   <label htmlFor="gaeste">Anzahl Gäste
    <span className="gaeste-regler"><input id="gaeste" type="range" min={10} max={200} step={5} value={guests} onChange={e => setGuests(Number(e.target.value))}/><output htmlFor="gaeste">{guests}</output></span>
   </label>
   <table>
    <tbody>
     <tr><td>{p.name}<small>{guests} × {euro(p.pricePerPersonCents)}</small></td><td>{euro(r.foodCents)}</td></tr>
     <tr><td>Lieferung und Aufbau</td><td>{euro(r.deliveryCents)}</td></tr>
     <tr className="summe"><td>Gesamt</td><td>{euro(r.totalCents)}</td></tr>
    </tbody>
   </table>
   {tooFew ? <p className="fehler">Dieses Paket gibt es ab {p.minGuests} Gästen.</p> : <p className="hinweis-klein">Das sind {euro(r.perGuestCents)} pro Gast, inkl. 7 % MwSt.</p>}
   <Link className="knopf" href={`/bestellen?paket=${pkg}&gaeste=${guests}`}>Mit {guests} Gästen weiter</Link>
  </div>
 </div>;
}
