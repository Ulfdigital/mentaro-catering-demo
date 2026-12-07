import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate, earliestDate, inDeliveryArea} from '../lib/pricing.ts';

test('Paket + Getränke je Stück + Lieferpauschale', () => {
 const r = calculate({guests: 40, packageId: 'empfang', items: {wasser: 12, kaffee: 1}, delivery: 'lieferung'});
 assert.equal(r.foodCents, 40 * 2450 + 12 * 290 + 40 * 350);
 assert.equal(r.deliveryCents, 2900);
 assert.equal(r.totalCents, r.foodCents + 2900);
 assert.deepEqual(r.problems, []);
});
test('Mindestgäste, Paket-Minimum und Mindestbestellwert werden verständlich gemeldet', () => {
 assert.match(calculate({guests: 5, packageId: null, items: {}, delivery: 'abholung'}).problems.join(' '), /mindestens 10 Gäste/);
 assert.match(calculate({guests: 20, packageId: 'festbuffet', items: {}, delivery: 'abholung'}).problems.join(' '), /ab 30 Gästen/);
 assert.match(calculate({guests: 10, packageId: null, items: {crostini: 20}, delivery: 'abholung'}).problems.join(' '), /Mindestbestellwert/);
 assert.equal(calculate({guests: 10, packageId: null, items: {}, delivery: 'lieferung'}).deliveryCents, 0);
});
test('Liefergebiet und Vorlaufzeit', () => {
 assert.equal(inDeliveryArea('10115'), true); assert.equal(inDeliveryArea('17235'), false); assert.equal(inDeliveryArea('1011'), false);
 assert.equal(earliestDate(new Date('2026-12-07T10:00:00Z')), '2026-12-09');
});
