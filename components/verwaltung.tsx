'use client';
import {useEffect, useMemo, useState} from 'react';
import {PACKAGES} from '@/lib/menu.ts';
import {euro} from '@/lib/pricing.ts';
import {alleBestellungen, kuechenliste, STATUS_TEXT, statusSetzen, summe, type Bestellung, type Status} from '@/lib/verwaltung.ts';

const datum = (d: string) => new Date(d + 'T12:00').toLocaleDateString('de-DE', {weekday: 'short', day: '2-digit', month: '2-digit'});
const NAECHSTER: Partial<Record<Status, {status: Status; text: string}>> = {
 neu: {status: 'bestaetigt', text: 'Bestellung bestätigen'},
 bestaetigt: {status: 'vorbereitung', text: 'In Vorbereitung'},
 vorbereitung: {status: 'geliefert', text: 'Als geliefert markieren'}
};

export function Verwaltung() {
 const [liste, setListe] = useState<Bestellung[] | null>(null);
 const [ansicht, setAnsicht] = useState<'bestellungen' | 'kueche'>('bestellungen');
 const [offen, setOffen] = useState<string | null>(null);
 const [tagWahl, setTagWahl] = useState('');

 useEffect(() => {
  const alle = alleBestellungen();
  setListe(alle);
  const eigene = alle.find(b => b.eigene);
  if (eigene) setOffen(eigene.number);
 }, []);

 const sortiert = useMemo(() => (liste || []).slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), [liste]);
 const tage = useMemo(() => [...new Set(sortiert.filter(b => b.status !== 'storniert' && b.status !== 'geliefert').map(b => b.date))], [sortiert]);
 const tag = tagWahl || tage[0] || '';
 const kueche = useMemo(() => kuechenliste(sortiert.filter(b => b.date === tag)), [sortiert, tag]);

 if (!liste) return <p>Verwaltung wird geladen …</p>;

 const aktiv = sortiert.filter(b => b.status !== 'storniert' && b.status !== 'geliefert');
 const neu = sortiert.filter(b => b.status === 'neu').length;
 const umsatz = aktiv.reduce((s, b) => s + summe(b).totalCents, 0);
 const gaeste = aktiv.reduce((s, b) => s + b.guests, 0);
 const setzen = (n: string, s: Status) => setListe(statusSetzen(n, s));

 return <div className="verwaltung">
  <div className="kennzahlen">
   <div><span>Neue Bestellungen</span><b>{neu}</b></div>
   <div><span>Anstehende Aufträge</span><b>{aktiv.length}</b></div>
   <div><span>Gäste gesamt</span><b>{gaeste}</b></div>
   <div><span>Auftragswert</span><b>{euro(umsatz)}</b></div>
  </div>

  <div className="reiter" role="tablist">
   <button role="tab" aria-selected={ansicht === 'bestellungen'} onClick={() => setAnsicht('bestellungen')}>Bestellungen</button>
   <button role="tab" aria-selected={ansicht === 'kueche'} onClick={() => setAnsicht('kueche')}>Küchenliste</button>
  </div>

  {ansicht === 'bestellungen' && <ul className="auftraege">
   {sortiert.map(b => {
    const c = summe(b); const pkg = PACKAGES.find(p => p.id === b.packageId); const auf = offen === b.number;
    return <li key={b.number} className={b.eigene ? 'eigene' : undefined}>
     <button className="auftrag-zeile" aria-expanded={auf} onClick={() => setOffen(auf ? null : b.number)}>
      <span className="wann"><b>{datum(b.date)}</b> {b.time} Uhr</span>
      <span className="wer"><b>{b.contact.company || b.contact.name}</b>{b.occasion}, {b.guests} Gäste{b.eigene && <em className="ihre">Ihre Testbestellung</em>}</span>
      <span className="betrag">{euro(c.totalCents)}</span>
      <span className={`status s-${b.status}`}>{STATUS_TEXT[b.status]}</span>
     </button>
     {auf && <div className="auftrag-detail">
      <div>
       <h3>Bestellung {b.number}</h3>
       <table><tbody>
        {c.lines.map(l => <tr key={l.label}><td>{l.label}<small>{l.detail}</small></td><td>{euro(l.cents)}</td></tr>)}
        {c.deliveryCents > 0 && <tr><td>Lieferung und Aufbau</td><td>{euro(c.deliveryCents)}</td></tr>}
        <tr className="summe"><td>Gesamt</td><td>{euro(c.totalCents)}</td></tr>
       </tbody></table>
       {pkg && <p className="hinweis-klein">Paket enthält: {pkg.includes.join(', ')}.</p>}
      </div>
      <div>
       <h3>{b.delivery === 'lieferung' ? 'Lieferung' : 'Abholung'}</h3>
       <p>{b.contact.name}{b.contact.company && <><br/>{b.contact.company}</>}<br/>
        {b.delivery === 'lieferung' ? <>{b.contact.street}, {b.zip} {b.contact.city}</> : 'Abholung im Laden'}<br/>
        Tel. {b.contact.phone}</p>
       {b.contact.notes && <p className="notiz"><b>Hinweis:</b> {b.contact.notes}</p>}
       <div className="aktionen">
        {NAECHSTER[b.status] && <button className="knopf klein" onClick={() => setzen(b.number, NAECHSTER[b.status]!.status)}>{NAECHSTER[b.status]!.text}</button>}
        {b.status !== 'storniert' && b.status !== 'geliefert' && <button className="knopf klein leise" onClick={() => setzen(b.number, 'storniert')}>Stornieren</button>}
        {b.status === 'storniert' && <button className="knopf klein leise" onClick={() => setzen(b.number, 'neu')}>Wiederherstellen</button>}
       </div>
      </div>
     </div>}
    </li>;
   })}
  </ul>}

  {ansicht === 'kueche' && <div className="kueche">
   <div className="kueche-kopf">
    <label className="feld">Tag<select value={tag} onChange={e => setTagWahl(e.target.value)}>{tage.map(t => <option key={t} value={t}>{datum(t)}</option>)}</select></label>
    <button className="knopf klein leise" onClick={() => window.print()}>Küchenliste drucken</button>
   </div>
   <p className="hinweis-klein">Alles, was für {tag ? datum(tag) : 'diesen Tag'} vorbereitet werden muss, aus {sortiert.filter(b => b.date === tag && b.status !== 'storniert').length} Aufträgen zusammengerechnet.</p>
   {kueche.length === 0 ? <p>Für diesen Tag liegen keine Aufträge vor.</p> :
    <table className="kueche-tabelle"><thead><tr><th>Gericht / Paket</th><th>Menge</th></tr></thead><tbody>
     {kueche.map(z => <tr key={z.name}><td>{z.name}</td><td><b>{z.menge}</b> {z.einheit}</td></tr>)}
    </tbody></table>}
  </div>}
 </div>;
}
