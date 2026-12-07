'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ALLERGENS, CATEGORIES, MENU, type Diet} from '@/lib/menu.ts';
import {euro} from '@/lib/pricing.ts';

const FILTERS: {id: Diet | 'alle'; label: string}[] = [
 {id: 'alle', label: 'Alle Gerichte'}, {id: 'vegetarisch', label: 'Vegetarisch'}, {id: 'vegan', label: 'Vegan'}, {id: 'glutenfrei', label: 'Glutenfrei'}
];
// Vegane Gerichte sind auch vegetarisch.
const matches = (diets: Diet[], f: Diet | 'alle') => f === 'alle' || diets.includes(f) || (f === 'vegetarisch' && diets.includes('vegan'));

export function Speisekarte() {
 const [filter, setFilter] = useState<Diet | 'alle'>('alle');
 const shown = MENU.filter(i => matches(i.diets, filter));
 return <>
  <div className="filter" role="group" aria-label="Gerichte filtern">
   {FILTERS.map(f => <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>)}
  </div>
  <p className="hinweis-klein" aria-live="polite">{shown.length} von {MENU.length} Gerichten</p>
  {CATEGORIES.map(cat => {
   const items = shown.filter(i => i.category === cat);
   if (!items.length) return null;
   return <section key={cat} className="kategorie" aria-labelledby={'k-' + cat}>
    <h2 id={'k-' + cat}>{cat}</h2>
    <ul className="gerichte">
     {items.map(i => <li key={i.id} className="gericht">
      <div>
       <h3>{i.name}</h3>
       <p>{i.description}</p>
       <div className="marken">
        {i.diets.map(d => <span key={d} className="marke-tag">{d}</span>)}
        {i.allergens.length > 0 && <span className="allergene" title={i.allergens.map(a => `${a}: ${ALLERGENS[a]}`).join(', ')}>Allergene: {i.allergens.map(a => ALLERGENS[a]).join(', ')}</span>}
       </div>
      </div>
      <div className="preis">{euro(i.priceCents)}<small>{i.unit === 'person' ? 'pro Person' : 'pro Stück'}</small><Link className="knopf klein leise" style={{marginTop: '.5rem'}} href={`/bestellen?gericht=${i.id}`} aria-label={`${i.name} bestellen`}>Bestellen</Link></div>
     </li>)}
    </ul>
   </section>;
  })}
 </>;
}
