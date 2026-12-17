import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument, PageSizes } from 'pdf-lib';
import { schedulePdf, scheduleSections } from '../src/lib/server/schedule-pdf.js';

const teams = [{ id: 'a', name: 'Grün' }, { id: 'b', name: 'Blau' }];
const game = { matchNumber: 1, phase: 'gruppe', group: 'A', round: 1, scheduledTime: '09:00', field: 2,
	teamAId: 'a', teamBId: 'b', status: 'Beendet', scoreA: 0, scoreB: 0 };

test('PDF zeigt Gruppen vor K.-o., 0:0 und offene Plätze', () => {
	const sections = scheduleSections(teams, [
		{ matchNumber: 2, phase: 'ko', round: 1, roundName: 'Final', scheduledTime: '09:20', field: 1,
			sourceA: { type: 'group', rank: 1, group: 'A' }, sourceB: { type: 'winner', matchNumber: 1 } },
		game
	]);
	assert.deepEqual(sections[0].rows[0], [1, '09:00', 2, 'A', 'Grün', 'Blau', '0 : 0']);
	assert.equal(sections[1].title, 'Final');
	assert.deepEqual(sections[1].rows[0].slice(4), ['1. Gruppe A', 'Sieger Spiel 1', '___ : ___']);
});

test('Langer Spielplan ergibt lesbares mehrseitiges A4-PDF', async () => {
	const tournament = { name: 'Zürich 🏆', mode: 'liga', fields: 2, matchDuration: 15, startTime: '09:00' };
	const matches = Array.from({length: 65}, (_, i) => ({ ...game, phase: 'liga', group: null, matchNumber: i + 1 }));
	const bytes = await schedulePdf(tournament, [{id:'a', name:'W'.repeat(40)}, teams[1]], matches);
	const doc = await PDFDocument.load(bytes);
	assert.equal(doc.getTitle(), 'Spielplan – Zürich 🏆');
	assert.ok(doc.getPageCount() > 1);
	for (const page of doc.getPages()) assert.deepEqual([page.getWidth(), page.getHeight()], PageSizes.A4);
});
