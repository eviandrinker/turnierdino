import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addSecurityHeaders } from '../src/lib/server/security-headers.js';

test('Sicherheits-Header werden ergänzt, bestehende Antwortdaten bleiben erhalten', async () => {
	const response = addSecurityHeaders(new Response('Inhalt', { status: 404, headers: { 'content-type': 'text/plain' } }));
	assert.equal(response.headers.get('x-frame-options'), 'DENY');
	assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
	assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
	assert.equal(response.headers.get('permissions-policy'), 'camera=(), microphone=(), geolocation=()');
	assert.equal(response.headers.get('content-type'), 'text/plain');
	assert.equal(response.status, 404);
	assert.equal(await response.text(), 'Inhalt');
});
