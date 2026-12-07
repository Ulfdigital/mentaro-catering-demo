import {test} from 'node:test';
import assert from 'node:assert/strict';
import {kundeAusLink} from '../lib/kunde.ts';
test('Firmenname aus Link', () => {
 assert.equal(kundeAusLink('Schulze-Catering'), 'Schulze Catering');
 assert.equal(kundeAusLink('Müller+&+Söhne'), 'Müller & Söhne');
 assert.equal(kundeAusLink('<script>x</script>'), 'scriptxscript');
 assert.equal(kundeAusLink(undefined), null);
 assert.equal(kundeAusLink('-'), null);
});
