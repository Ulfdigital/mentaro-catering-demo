import {test} from 'node:test';
import assert from 'node:assert/strict';
import {beispielBestellungen, kuechenliste, summe} from '../lib/verwaltung.ts';
test('Küchenliste rechnet pro Tag zusammen', () => {
 const heute = new Date('2026-12-07T10:00:00');
 const alle = beispielBestellungen(heute);
 const tag = alle.filter(b => b.date === '2026-12-09');
 assert.equal(tag.length, 2);
 const k = kuechenliste(tag);
 assert.deepEqual(k.find(z => z.name === 'Paket Festliches Buffet'), {name: 'Paket Festliches Buffet', menge: 80, einheit: 'Personen'});
 for (const b of alle) assert.ok(summe(b).totalCents > 0 && summe(b).problems.length === 0, b.number + ': ' + summe(b).problems.join(' '));
});
