import test from 'node:test';
import assert from 'node:assert/strict';
import { presentation } from '../src/lib/presentation.js';

const teams = Array.from({length: 10}, (_, i) => ({ id: i, name: 'Team ' + i }));
const games = Array.from({length: 5}, (_, i) => ({
	phase: 'liga', round: 1, teamAId: i * 2, teamBId: i * 2 + 1,
	status: 'Beendet', scoreA: 0, scoreB: 0
}));

test('Beamer verteilt Spiele und Tabelle vollständig und zeigt 0:0', () => {
	const view = presentation({ currentRound: 1, joinCode: '123456', ownerId: 'privat' }, teams, games);
	assert.deepEqual(view.current.map(p => p.rows.length), [4, 1]);
	assert.deepEqual(view.tables.map(p => p.rows.length), [7, 3]);
	assert.equal(view.current[0].rows[0].score, '0 : 0');
	assert.equal(view.tables[0].rows[0].points, 1);
	assert.doesNotMatch(JSON.stringify(view), /123456|privat/);
});

test('Gruppen, Finalvorschau und Turniersieger', () => {
	const grouped = teams.map(t => ({...t, group: t.id < 5 ? 'A' : 'B'}));
	const matches = [{...games[0], phase: 'gruppe'}, {phase:'ko', round:1, roundName:'Final', sourceA:{type:'group', rank:1, group:'A'}}];
	const view = presentation({currentRound:1}, grouped, matches);
	assert.deepEqual(view.tables.map(t => t.title), ['Gruppe A','Gruppe B']);
	assert.equal(view.upcoming[0].rows[0].a, '1. Gruppe A');
	assert.equal(presentation({mode:'ko'}, teams, matches.slice(1), 1).winner, 'Team 1');
});
