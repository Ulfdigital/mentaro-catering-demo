'use client';
import {useMemo, useState} from 'react';
import Link from 'next/link';
import {CATEGORIES, MENU, OCCASIONS, PACKAGES} from '@/lib/menu.ts';
import {calculate, earliestDate, euro, inDeliveryArea, RULES} from '@/lib/pricing.ts';
import {eigeneBestellungHinzufuegen} from '@/lib/verwaltung.ts';

type Step = 1 | 2 | 3 | 4;
const STEPS = ['Anlass', 'Gerichte', 'Lieferung & Kontakt'];

export function Bestellung({initialPackage, initialGuests, initialItem}: {initialPackage: string | null; initialGuests: number | null; initialItem: string | null}) {
 const [step, setStep] = useState<Step>(1);
 const [occasion, setOccasion] = useState(OCCASIONS[0]);
 const [date, setDate] = useState('');
 const [time, setTime] = useState('12:00');
 const [guests, setGuests] = useState(initialGuests ?? 30);
 const [zip, setZip] = useState('');
 const [packageId, setPackageId] = useState<string | null>(initialPackage);
 const [items, setItems] = useState<Record<string, number>>(() => {
  const it = MENU.find(m => m.id === initialItem);
  return it ? {[it.id]: it.unit === 'person' ? 1 : 20} : {};
 });
 const [delivery, setDelivery] = useState<'lieferung' | 'abholung'>('lieferung');
 const [contact, setContact] = useState({name: '', company: '', email: '', phone: '', street: '', city: '', notes: ''});
 const [accepted, setAccepted] = useState(false);
 const [sending, setSending] = useState(false);
 const [error, setError] = useState('');
 const [result, setResult] = useState<{number: string; totalCents: number} | null>(null);

 const calc = useMemo(() => calculate({guests, packageId, items, delivery}), [guests, packageId, items, delivery]);
 const minDate = earliestDate();
 const zipOk = /^\d{5}$/.test(zip);
 const deliverable = zipOk && inDeliveryArea(zip);
 const step1Problems = [
  !date ? 'Bitte ein Datum wählen.' : date < minDate ? `Bestellungen bitte mindestens ${RULES.leadTimeHours} Stunden vorher – frühestens ${new Date(minDate).toLocaleDateString('de-DE')}.` : '',
  guests < RULES.minGuests ? `Bitte mindestens ${RULES.minGuests} Gäste angeben.` : guests > RULES.maxGuests ? `Für mehr als ${RULES.maxGuests} Gäste erstellen wir gern ein persönliches Angebot.` : '',
  !zipOk ? 'Bitte die Postleitzahl des Veranstaltungsorts angeben (5 Ziffern).' : ''
 ].filter(Boolean);
 const step3Problems = [
  !contact.name.trim() ? 'Bitte Ihren Namen angeben.' : '',
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) ? 'Bitte eine gültige E-Mail-Adresse angeben.' : '',
  contact.phone.replace(/\D/g, '').length < 6 ? 'Bitte eine Telefonnummer für Rückfragen angeben.' : '',
  delivery === 'lieferung' && (!contact.street.trim() || !contact.city.trim()) ? 'Bitte die Lieferadresse vollständig angeben.' : '',
  delivery === 'lieferung' && !deliverable ? 'An diese Postleitzahl liefern wir leider nicht – bitte „Selbst abholen“ wählen.' : '',
  !accepted ? 'Bitte die Bestellbedingungen bestätigen.' : ''
 ].filter(Boolean);

 const setQty = (id: string, q: number) => setItems(prev => {const n = {...prev}; if (q <= 0) delete n[id]; else n[id] = Math.min(9999, q); return n;});

 async function submit() {
  setSending(true); setError('');
  try {
   const r = await fetch('/api/bestellung', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({occasion, date, time, guests, zip, packageId, items, delivery, contact})});
   const json = await r.json().catch(() => ({}));
   if (!r.ok) {setError(String(json.message || 'Die Bestellung konnte nicht gesendet werden. Bitte erneut versuchen.')); return;}
   eigeneBestellungHinzufuegen({number: json.number, occasion, date, time, guests, zip, packageId, items, delivery, contact, status: 'neu'});
   setResult({number: json.number, totalCents: json.totalCents}); setStep(4); window.scrollTo({top: 0});
  } catch {setError('Keine Verbindung. Bitte Internetverbindung prüfen und erneut senden.');}
  finally {setSending(false);}
 }

 if (step === 4 && result) {
  const wann = `${new Date(date).toLocaleDateString('de-DE')} um ${time} Uhr`;
  const positionen = calc.lines.map(l => `${l.label} (${l.detail})`).join('\n');
  return <div className="bestaetigung">
   <h1>Vielen Dank für Ihre Bestellung!</h1>
   <p className="nummer">Bestellnummer {result.number}</p>
   <p>Wir haben Ihre Bestellung über <b>{euro(result.totalCents)}</b> für <b>{guests} Gäste</b> am <b>{wann}</b> erhalten.</p>
   <p className="probleme" style={{color: 'var(--tinte)', background: 'var(--leinen)'}}>Dies ist eine <b>Demo</b>: Es wurde nichts bestellt, nichts gespeichert und keine E-Mail verschickt. So sähen die automatischen E-Mails in der echten Version aus:</p>
   <div className="mails">
    <article className="mail">
     <p className="mail-kopf"><span>An: {contact.email}</span><b>Ihre Bestellung {result.number} bei Max Mustermann Catering</b></p>
     <pre>{`Guten Tag ${contact.name},

vielen Dank für Ihre Bestellung! Wir haben sie erhalten und melden uns innerhalb von 24 Stunden mit der verbindlichen Bestätigung.

Termin: ${wann}
Gäste: ${guests}
${delivery === 'lieferung' ? `Lieferung an: ${contact.street}, ${zip} ${contact.city}` : 'Abholung: Musterstraße 1, 12345 Musterstadt'}

${positionen}${calc.deliveryCents ? `\nLieferung und Aufbau (${euro(calc.deliveryCents)})` : ''}
Gesamt: ${euro(result.totalCents)} inkl. MwSt.

Änderungen sind bis 48 Stunden vor dem Termin kostenlos möglich.

Herzliche Grüße
Ihr Team von Max Mustermann Catering`}</pre>
    </article>
    <article className="mail">
     <p className="mail-kopf"><span>An: den Betrieb</span><b>Neue Bestellung {result.number}: {guests} Gäste am {wann}</b></p>
     <pre>{`Neue Online-Bestellung

Kunde: ${contact.name}${contact.company ? ` (${contact.company})` : ''}
Telefon: ${contact.phone}
Anlass: ${occasion}
Termin: ${wann}, ${delivery === 'lieferung' ? `Lieferung nach PLZ ${zip}` : 'Abholung'}
Summe: ${euro(result.totalCents)}
${contact.notes ? `\nHinweis des Kunden: ${contact.notes}\n` : ''}
Bestellung ansehen und bestätigen: in der Verwaltung`}</pre>
    </article>
   </div>
   <p className="held-aktionen"><Link className="knopf" href="/verwaltung">So sieht der Betrieb die Bestellung</Link><Link className="knopf leise" href="/">Zur Startseite</Link></p>
  </div>;
 }

 const slip = <div className="zettel" aria-live="polite">
  <h2>Ihr Bestellzettel</h2>
  <p className="kopfzeile">{occasion}{date ? `, ${new Date(date).toLocaleDateString('de-DE')}` : ''}{time ? ` um ${time} Uhr` : ''}<br/>{guests} Gäste{zipOk ? `, PLZ ${zip}` : ''}</p>
  {calc.lines.length === 0 ? <p className="leer">Noch nichts ausgewählt.</p> :
   <table><tbody>
    {calc.lines.map(l => <tr key={l.label}><td>{l.label}<small>{l.detail}</small></td><td>{euro(l.cents)}</td></tr>)}
    {calc.deliveryCents > 0 && <tr><td>Lieferung und Aufbau</td><td>{euro(calc.deliveryCents)}</td></tr>}
    <tr className="summe"><td>Gesamt</td><td>{euro(calc.totalCents)}</td></tr>
   </tbody></table>}
  {calc.totalCents > 0 && <p className="hinweis-klein">{euro(calc.perGuestCents)} pro Gast, darin {euro(calc.vatCents)} MwSt.</p>}
 </div>;

 return <div className="bestell-raster">
  <div>
   <ol className="schritte" aria-label="Bestellschritte">{STEPS.map((s, i) => <li key={s} aria-current={step === i + 1 ? 'step' : undefined}>{i + 1}. {s}</li>)}</ol>

   {step === 1 && <section aria-labelledby="s1">
    <h1 id="s1">Wann und für wie viele Gäste?</h1>
    <div className="raster">
     <label className="feld">Anlass<select value={occasion} onChange={e => setOccasion(e.target.value)}>{OCCASIONS.map(o => <option key={o}>{o}</option>)}</select></label>
     <label className="feld">Anzahl Gäste<input type="number" inputMode="numeric" min={RULES.minGuests} max={RULES.maxGuests} value={guests} onChange={e => setGuests(Number(e.target.value))}/></label>
     <label className="feld">Datum<input type="date" min={minDate} value={date} onChange={e => setDate(e.target.value)}/><span className="hilfe">Frühestens in {RULES.leadTimeHours} Stunden.</span></label>
     <label className="feld">Uhrzeit (Lieferung bzw. Abholung)<input type="time" min="07:00" max="21:00" step={900} value={time} onChange={e => setTime(e.target.value)}/></label>
     <label className="feld breit">Postleitzahl des Veranstaltungsorts<input type="text" inputMode="numeric" maxLength={5} value={zip} onChange={e => setZip(e.target.value.replace(/\D/g, ''))} placeholder="z. B. 10115"/>
      <span className="hilfe">{zipOk ? (deliverable ? '✓ Wir liefern zu Ihnen.' : 'Außerhalb unseres Liefergebiets – Sie können selbst abholen.') : 'Demo-Liefergebiet: Postleitzahlen 10000 bis 14999.'}</span></label>
    </div>
    {step1Problems.length > 0 && date !== '' && <div className="probleme"><ul>{step1Problems.map(p => <li key={p}>{p}</li>)}</ul></div>}
    <div className="weiter"><span/><button type="button" className="knopf" disabled={step1Problems.length > 0} onClick={() => {setStep(2); if (zipOk && !deliverable) setDelivery('abholung');}}>Weiter zu den Gerichten</button></div>
   </section>}

   {step === 2 && <section aria-labelledby="s2">
    <h1 id="s2">Was darf es sein?</h1>
    <h2>Paket wählen <span className="hinweis-klein">(optional)</span></h2>
    <div className="wahl">
     {PACKAGES.map(p => <label key={p.id} className="paket-wahl">
      <input type="radio" name="paket" checked={packageId === p.id} onChange={() => setPackageId(p.id)}/>
      <span><b>{p.name}</b><br/><span className="hinweis-klein">{p.description} Ab {p.minGuests} Gästen.</span></span>
      <b>{euro(p.pricePerPersonCents)}<small className="hinweis-klein"> p. P.</small></b>
     </label>)}
     {packageId && <button type="button" className="knopf leise klein" style={{justifySelf: 'start'}} onClick={() => setPackageId(null)}>Ohne Paket bestellen</button>}
    </div>
    <h2 style={{marginTop: '2rem'}}>Einzelne Gerichte und Getränke</h2>
    <p className="hinweis-klein">Gerichte „pro Person“ werden automatisch für alle {guests} Gäste berechnet, Getränke und Fingerfood nach Stückzahl.</p>
    {CATEGORIES.map(cat => <div key={cat}>
     <h3 style={{marginTop: '1.5rem'}}>{cat}</h3>
     {MENU.filter(m => m.category === cat).map(m => {
      const q = items[m.id] || 0;
      return <div key={m.id} className="posten">
       <span>{m.name}<small>{euro(m.priceCents)} {m.unit === 'person' ? 'pro Person' : 'pro Stück'}{m.diets.length ? ` – ${m.diets.join(', ')}` : ''}</small></span>
       {m.unit === 'person'
        ? <label className="schalter"><input type="checkbox" checked={q > 0} onChange={e => setQty(m.id, e.target.checked ? 1 : 0)}/>Für alle</label>
        : <span className="menge"><button type="button" aria-label={`${m.name}: weniger`} onClick={() => setQty(m.id, q - 10)}>−</button><output aria-label={`Anzahl ${m.name}`}>{q}</output><button type="button" aria-label={`${m.name}: 10 mehr`} onClick={() => setQty(m.id, q + 10)}>+</button></span>}
      </div>;
     })}
    </div>)}
    {calc.problems.length > 0 && <div className="probleme"><ul>{calc.problems.map(p => <li key={p}>{p}</li>)}</ul></div>}
    <div className="weiter"><button type="button" className="knopf leise" onClick={() => setStep(1)}>Zurück</button><button type="button" className="knopf" disabled={calc.problems.length > 0} onClick={() => {setStep(3); window.scrollTo({top: 0});}}>Weiter zu Lieferung und Kontakt</button></div>
   </section>}

   {step === 3 && <section aria-labelledby="s3">
    <h1 id="s3">Lieferung und Kontakt</h1>
    <div className="wahl" role="radiogroup" aria-label="Lieferart">
     <label className="paket-wahl"><input type="radio" name="lieferung" checked={delivery === 'lieferung'} disabled={!deliverable} onChange={() => setDelivery('lieferung')}/><span><b>Lieferung mit Aufbau</b><br/><span className="hinweis-klein">{deliverable ? 'Wir liefern pünktlich und bauen auf.' : 'Für diese Postleitzahl nicht verfügbar.'}</span></span><b>{euro(RULES.deliveryFeeCents)}</b></label>
     <label className="paket-wahl"><input type="radio" name="lieferung" checked={delivery === 'abholung'} onChange={() => setDelivery('abholung')}/><span><b>Selbst abholen</b><br/><span className="hinweis-klein">Musterstraße 1, 12345 Musterstadt</span></span><b>kostenlos</b></label>
    </div>
    <div className="raster" style={{marginTop: '1.5rem'}}>
     <label className="feld">Name *<input type="text" autoComplete="name" value={contact.name} onChange={e => setContact({...contact, name: e.target.value})}/></label>
     <label className="feld">Firma<input type="text" autoComplete="organization" value={contact.company} onChange={e => setContact({...contact, company: e.target.value})}/></label>
     <label className="feld">E-Mail *<input type="email" autoComplete="email" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})}/></label>
     <label className="feld">Telefon *<input type="tel" autoComplete="tel" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})}/></label>
     {delivery === 'lieferung' && <>
      <label className="feld">Straße und Hausnummer *<input type="text" autoComplete="street-address" value={contact.street} onChange={e => setContact({...contact, street: e.target.value})}/></label>
      <label className="feld">Ort *<input type="text" autoComplete="address-level2" value={contact.city} onChange={e => setContact({...contact, city: e.target.value})}/><span className="hilfe">PLZ {zip}</span></label>
     </>}
     <label className="feld breit">Hinweise (z. B. Allergien, Aufbauort, Ansprechpartner vor Ort)<textarea rows={3} value={contact.notes} onChange={e => setContact({...contact, notes: e.target.value})}/></label>
    </div>
    <label className="schalter" style={{marginTop: '1rem'}}><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)}/>Ich habe die Bestellbedingungen und die Datenschutzhinweise gelesen.</label>
    {(step3Problems.length > 0 && contact.name !== '') && <div className="probleme"><ul>{step3Problems.map(p => <li key={p}>{p}</li>)}</ul></div>}
    {error && <p className="fehler" role="alert">{error}</p>}
    <div className="weiter"><button type="button" className="knopf leise" onClick={() => setStep(2)}>Zurück</button><button type="button" className="knopf" disabled={step3Problems.length > 0 || sending} onClick={submit}>{sending ? 'Wird gesendet …' : `Zahlungspflichtig bestellen (${euro(calc.totalCents)})`}</button></div>
    <p className="hinweis-klein">Demo: Es wird nichts bestellt und nichts gespeichert.</p>
   </section>}

   <div className="mobil-summe" aria-hidden="true"><span>Gesamt</span><span>{euro(calc.totalCents)}</span></div>
  </div>
  <aside aria-label="Bestellzettel">{slip}</aside>
 </div>;
}
