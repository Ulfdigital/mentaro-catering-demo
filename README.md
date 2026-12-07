# Max Mustermann Catering – Demo (Ulf Digital)

Demo-Website für Catering-Betriebe: Startseite mit Schnellrechner, Speisekarte (Filter vegetarisch/vegan/glutenfrei, Allergene nach LMIV), Online-Bestellung in 3 Schritten mit live mitrechnendem Bestellzettel (Pakete pro Person, Einzelgerichte, Mindestgäste, Mindestbestellwert, 48 h Vorlauf, Liefergebiet nach PLZ, Lieferpauschale, MwSt.).

Alles ist Beispiel: Firma „Max Mustermann Catering“, Gerichte, Preise und Kundenstimmen sind erfunden. Bestellungen werden geprüft und mit Demo-Nummer bestätigt, aber nicht gespeichert und nicht versendet. `robots: noindex`.

- Daten: `lib/menu.ts` (Gerichte, Pakete, Allergene) – hier für einen echten Kunden anpassen.
- Regeln/Preise: `lib/pricing.ts` (`RULES`), Tests: `npm test`.
- Nächste Ausbaustufen: Verwaltung für Bestellungen, E-Mails, Personalisierung pro Interessent, Stripe (Testmodus).
