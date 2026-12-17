import { currentMatchday, matchdays } from './matchdays.js';
import { calculateStandings } from './standings.js';

function paginate(rows, size, title) {
	return Array.from({ length: Math.ceil(rows.length / size) }, (_, i) => ({
		title, rows: rows.slice(i * size, (i + 1) * size)
	}));
}

export function matchLabel(names, match, side) {
	const name = names.get(match[`team${side}Id`]);
	const source = match[`source${side}`];
	if (name) return name;
	if (source?.type === 'winner') return `Sieger Spiel ${source.matchNumber}`;
	if (source?.type === 'group') return `${source.rank}. Gruppe ${source.group}`;
	return 'Noch offen';
}

export function presentation(tournament, teams, matches, winnerId) {
	const names = new Map(teams.map(team => [team.id, team.name]));
	const days = matchdays(matches);
	const index = currentMatchday(tournament, matches) - 1;
	const day = days[index];
	const next = days[index + 1];
	function games(round) {
		return round.matches.map(m => ({
			info: `${m.scheduledTime} · Feld ${m.field}${m.group ? ' · Gruppe ' + m.group : ''} · Spiel ${m.matchNumber}`,
			a: matchLabel(names, m, 'A'), b: matchLabel(names, m, 'B'),
			score: m.status === 'Beendet' ? `${m.scoreA} : ${m.scoreB}` : '– : –'
		}));
	}
	const groups = [...new Set(teams.map(t => t.group).filter(Boolean))].sort();
	const tables = (groups.length ? groups : [null]).flatMap(group => {
		const rows = calculateStandings(group ? teams.filter(t => t.group === group) : teams, matches);
		return paginate(rows, 7, group ? `Gruppe ${group}` : 'Live-Tabelle');
	});
	return {
		name: tournament.name, id: tournament.id, winner: names.get(winnerId) ?? null,
		current: day ? paginate(games(day), 4, day.label) : [],
		upcoming: next ? paginate(games(next), 2, next.label) : [],
		tables: tournament.mode === 'ko' ? [] : tables,
		rounds: days.filter(d => d.phase === 'ko').map(d => ({
			label: d.label, total: d.matches.length, finished: d.matches.filter(m => m.status === 'Beendet').length
		}))
	};
}
