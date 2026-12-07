import type {Metadata} from 'next';
import Link from 'next/link';
import {Atkinson_Hyperlegible, Bricolage_Grotesque} from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({subsets: ['latin'], variable: '--font-bricolage', display: 'swap'});
const atkinson = Atkinson_Hyperlegible({subsets: ['latin'], weight: ['400', '700'], variable: '--font-atkinson', display: 'swap'});

export const metadata: Metadata = {
 title: {default: 'Max Mustermann Catering – Demo', template: '%s – Max Mustermann Catering (Demo)'},
 description: 'Demo-Website von Ulf Digital: So kann die Online-Bestellung für einen Catering-Betrieb aussehen.',
 // Demo – nicht in Suchmaschinen aufnehmen.
 robots: {index: false, follow: false}
};

export default function RootLayout({children}: {children: React.ReactNode}) {
 return <html lang="de" className={`${bricolage.variable} ${atkinson.variable}`}>
  <body>
   <div className="demo-band" role="note"><b>Demo-Website</b> von Ulf Digital – so könnte Ihre Seite aussehen. Firma, Gerichte und Preise sind Beispiele, Bestellungen werden nicht ausgeführt.</div>
   <header className="kopf">
    <div className="wrap">
     <Link href="/" className="marke" aria-label="Max Mustermann Catering – zur Startseite">
      <span className="marke-zeichen" aria-hidden="true">MM</span>
      <span className="marke-name">Max Mustermann Catering<small>Musterstadt und Umgebung</small></span>
     </Link>
     <nav className="nav" aria-label="Hauptnavigation">
      <Link href="/speisekarte">Speisekarte</Link>
      <Link href="/#pakete">Pakete</Link>
      <Link href="/#ablauf">So läuft's</Link>
      <Link href="/bestellen" className="knopf klein">Jetzt bestellen</Link>
     </nav>
    </div>
   </header>
   <main>{children}</main>
   <footer className="fuss">
    <div className="wrap">
     <div><p><b>Max Mustermann Catering</b> (Demo)</p><p>Musterstraße 1, 12345 Musterstadt</p><p>Telefon 01234 567890 · Beispielangaben</p></div>
     <div><p>Diese Demo wurde erstellt von <b>Ulf Digital</b>.</p><p>Sie möchten so eine Seite für Ihren Betrieb? Sprechen Sie mich an.</p><p><Link href="/verwaltung">Verwaltung für den Betrieb</Link></p><p><Link href="/impressum">Impressum</Link> · <Link href="/datenschutz">Datenschutz</Link></p></div>
    </div>
   </footer>
  </body>
 </html>;
}
