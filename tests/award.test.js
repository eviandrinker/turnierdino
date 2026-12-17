import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldCelebrate } from '../src/lib/award.js';

const running = { id: 'cup', winner: null };
const final = { id: 'cup', winner: 'Rot' };

test('Siegerehrung startet einmal beim Abschluss, auch nach Live-Aktualisierungen', () => {
	const states = [running, running, final, { ...final }, final];
	assert.deepEqual(states.slice(1).map((state, i) => shouldCelebrate(states[i], state)), [false, true, false, false]);
});

test('Kein automatischer Start beim Öffnen, Turnierwechsel oder Korrigieren', () => {
	assert.equal(shouldCelebrate(final, final), false);
	assert.equal(shouldCelebrate(running, { ...final, id: 'liga' }), false);
	assert.equal(shouldCelebrate(final, { ...final, winner: 'Blau' }), false);
	assert.equal(shouldCelebrate(final, running), false);
});
