import {Verwaltung} from '@/components/verwaltung';
export const metadata = {title: 'Verwaltung'};
export default function VerwaltungPage() {
 return <section className="abschnitt"><div className="wrap">
  <h1>Verwaltung</h1>
  <p className="verwaltung-hinweis">So sieht der Betrieb seine Bestellungen. In der echten Version ist dieser Bereich mit Passwort geschützt. Die Aufträge hier sind Beispiele; Ihre eigene Testbestellung erscheint ganz oben, solange Sie die Seite nicht neu laden.</p>
  <Verwaltung/>
 </div></section>;
}
