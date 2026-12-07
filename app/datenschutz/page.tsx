import Link from 'next/link';
export const metadata = {title: 'Datenschutz'};
export default function Datenschutz() {
 return <section className="abschnitt"><div className="wrap">
  <h1>Datenschutz</h1>
  <p>Diese Website ist eine Demo von Ulf Digital. Verantwortlich ist der im <Link href="/impressum">Impressum</Link> genannte Anbieter.</p>
  <h2>Aufruf der Website</h2>
  <p>Die Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf verarbeitet der Hoster technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Seite, um die Seite auszuliefern und vor Missbrauch zu schützen (Art. 6 Abs. 1 Buchst. f DSGVO). Wir setzen keine Cookies, keine Analyse- oder Werbedienste.</p>
  <h2>Persönlicher Demo-Link</h2>
  <p>Wurde Ihnen ein persönlicher Link geschickt (mit Ihrem Firmennamen in der Adresse), wird beim Aufruf der Startseite der Firmenname im Server-Protokoll vermerkt, damit wir wissen, dass die Demo angesehen wurde. Es werden dabei keine Cookies gesetzt und keine weiteren Daten gespeichert; das Protokoll wird vom Hoster nach kurzer Zeit automatisch gelöscht (Art. 6 Abs. 1 Buchst. f DSGVO).</p>
  <h2>Demo-Bestellung</h2>
  <p>Wenn Sie die Beispielbestellung ausprobieren, werden Ihre Eingaben nur zur Prüfung an den Server gesendet und danach verworfen. Es wird nichts gespeichert und keine E-Mail verschickt. Bitte geben Sie in der Demo keine echten Daten ein – Beispielangaben genügen.</p>
  <h2>Ihre Rechte</h2>
  <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch sowie Beschwerde bei einer Datenschutz-Aufsichtsbehörde.</p>
 </div></section>;
}
