import Link from 'next/link';
import {PACKAGES} from '@/lib/menu.ts';
import {euro, RULES} from '@/lib/pricing.ts';
import {Schnellrechner} from '@/components/schnellrechner';
import {PaketBild, Tafel} from '@/components/illustrationen';
import {kundeAusLink} from '@/lib/kunde.ts';

type Props = {searchParams: Promise<{kunde?: string}>};

export async function generateMetadata({searchParams}: Props) {
 const kunde = kundeAusLink((await searchParams).kunde);
 return kunde ? {title: `Demo für ${kunde}`} : {};
}

export default async function Startseite({searchParams}: Props) {
 const kunde = kundeAusLink((await searchParams).kunde);
 // Nur Server-Protokoll (Vercel Logs), kein Cookie, keine IP: zeigt, welcher persönliche Link geöffnet wurde.
 if (kunde) console.log(`[demo-aufruf] kunde="${kunde}"`);
 return <>
  <section className="held">
   <div className="wrap">
    <div>
     {kunde && <p className="persoenlich">Persönliche Demo für <b>{kunde}</b>: So könnte Ihre eigene Website mit Online-Bestellung aussehen. Probieren Sie ruhig alles aus, es wird nichts bestellt.</p>}
     <h1>Frisch gekocht, pünktlich geliefert, schön angerichtet.</h1>
     <p className="unter">Catering für Firmenfeiern, Business-Lunch und Familienfeste in Musterstadt. Gerichte wählen, Preis sofort sehen und in zwei Minuten online bestellen.</p>
     <div className="held-aktionen">
      <Link className="knopf" href="/bestellen">Jetzt online bestellen</Link>
      <Link className="knopf leise" href="/speisekarte">Speisekarte ansehen</Link>
     </div>
     <p className="hinweis-klein" style={{marginTop: '1.5rem'}}>Ab {RULES.minGuests} Gästen, bis {RULES.leadTimeHours} Stunden vorher bestellbar. Wir liefern in Musterstadt und Umgebung.</p>
    </div>
    <Schnellrechner/>
   </div>
  </section>
  <div className="tafel-band"><Tafel/></div>

  <section className="abschnitt" id="pakete">
   <div className="wrap">
    <h2>Unsere Pakete</h2>
    <p>Feste Preise pro Person – Sie wissen vorher genau, was es kostet. Einzelne Gerichte und Getränke können Sie bei der Bestellung dazunehmen.</p>
    <div className="pakete">
     {PACKAGES.map(p => <article key={p.id} className="paket">
      <PaketBild id={p.id}/>
      <h3>{p.name}</h3>
      <p className="preis">{euro(p.pricePerPersonCents)} <small>pro Person, ab {p.minGuests} Gästen</small></p>
      <p>{p.description}</p>
      <ul>{p.includes.map(i => <li key={i}>{i}</li>)}</ul>
      <Link className="knopf klein" href={`/bestellen?paket=${p.id}`}>{p.name} bestellen</Link>
     </article>)}
    </div>
   </div>
  </section>

  <section className="abschnitt leinen" id="ablauf">
   <div className="wrap">
    <h2>So einfach geht's</h2>
    <ol className="ablauf">
     <li><h3>Anlass und Gäste angeben</h3><p>Datum, Uhrzeit und Gästezahl eintragen – wir prüfen sofort, ob wir liefern können.</p></li>
     <li><h3>Gerichte wählen</h3><p>Paket oder einzelne Gerichte aussuchen. Der Preis rechnet live mit, inklusive Lieferung.</p></li>
     <li><h3>Bestellen und genießen</h3><p>Sie erhalten sofort eine Bestätigung. Wir liefern pünktlich, bauen auf und holen danach alles wieder ab.</p></li>
    </ol>
   </div>
  </section>

  <section className="abschnitt betrieb">
   <div className="wrap">
    <div>
     <h2>Und so sieht es für den Betrieb aus</h2>
     <p>Jede Online-Bestellung landet sofort in der Verwaltung: mit allen Angaben, Status vom Eingang bis zur Lieferung und einer Küchenliste, die für jeden Tag zusammenrechnet, was vorbereitet werden muss. Kunde und Betrieb bekommen automatisch eine E-Mail.</p>
     <Link className="knopf" href="/verwaltung">Verwaltung ansehen</Link>
    </div>
    <ul className="betrieb-liste">
     <li>Keine Bestellungen mehr per Telefon mitschreiben</li>
     <li>Preise, Mindestmengen und Liefergebiet prüft die Seite selbst</li>
     <li>Küchenliste pro Tag auf Knopfdruck, auch zum Ausdrucken</li>
    </ul>
   </div>
  </section>

  <section className="abschnitt">
   <div className="wrap">
    <h2>Das sagen unsere Kunden</h2>
    <p className="hinweis-klein">Beispielstimmen für die Demo.</p>
    <div className="stimmen">
     <blockquote className="stimme"><p>„Für unsere Weihnachtsfeier mit 80 Leuten hat alles perfekt geklappt – pünktlich, heiß und richtig lecker.“</p><footer>Erika Musterfrau, Musterfirma GmbH</footer></blockquote>
     <blockquote className="stimme"><p>„Endlich ein Caterer, bei dem man online sofort sieht, was es kostet. Bestellt in fünf Minuten.“</p><footer>Max Beispiel, Agentur Beispiel</footer></blockquote>
    </div>
   </div>
  </section>
 </>;
}
