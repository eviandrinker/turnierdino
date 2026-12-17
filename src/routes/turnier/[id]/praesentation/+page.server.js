import { getTournamentPage } from '#lib/server/tournament-flow.js';
import { getMatches } from '#lib/server/db.js';
import { resolvePlaces, tournamentWinner } from '#lib/server/results.js';
import { currentMatchday } from '#lib/matchdays.js';
import { presentation } from '#lib/presentation.js';

export async function load({ params, setHeaders }) {
	setHeaders({ 'cache-control': 'no-store' });
	const { tournament, teams } = await getTournamentPage(params.id);
	const stored = await getMatches(params.id);
	const matches = resolvePlaces(stored, teams, currentMatchday(tournament, stored));
	return presentation(tournament, teams, matches, tournamentWinner(tournament, teams, matches));
}
