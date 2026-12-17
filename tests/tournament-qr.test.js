import test from 'node:test';
import assert from 'node:assert/strict';
import { tournamentLink, tournamentQr } from '../src/lib/tournament-qr.js';

test('QR-Ziel enthält nur die öffentliche Turnieradresse', () => {
	const origin = 'https://turnierdino.netlify.app';
	for (const suffix of ['/praesentation', '?angemeldet=1#tab']) {
		assert.equal(tournamentLink(origin + '/turnier/abc' + suffix, 'abc'), origin + '/turnier/abc');
	}
});

test('Turnier-QR wird als druckfähiges PNG erzeugt', async () => {
	const image = await tournamentQr('https://turnierdino.netlify.app', '7ac333d11d32100a457b59e2');
	assert.match(image, /^data:image\/png;base64,iVBOR/);
	const png = Buffer.from(image.split(',')[1], 'base64');
	assert.equal(png.readUInt32BE(16), png.readUInt32BE(20));
	assert.ok(png.readUInt32BE(16) >= 800);
});

test('Beitritts-QR öffnet die Teamanmeldung ohne Zahlencode im Link', async () => {
	const origin = 'https://turnierdino.netlify.app';
	assert.equal(tournamentLink(origin + '/turnier/abc/code', 'abc', true), origin + '/beitreten/abc');
	assert.notEqual(await tournamentQr(origin, 'abc', true), await tournamentQr(origin, 'abc'));
});
