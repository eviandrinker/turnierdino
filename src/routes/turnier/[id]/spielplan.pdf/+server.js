import { error } from '@sveltejs/kit';
import { getTournamentPage } from '#lib/server/tournament-flow.js';
import { getMatches } from '#lib/server/db.js';
import { resolvePlaces } from '#lib/server/results.js';
import { currentMatchday } from '#lib/matchdays.js';
import { schedulePdf } from '#lib/server/schedule-pdf.js';

export async function GET({ params }) {
	const { tournament, teams } = await getTournamentPage(params.id);
	const stored = await getMatches(params.id);
	if (!stored.length) error(404, 'Der Spielplan wurde noch nicht erstellt.');
	const matches = resolvePlaces(stored, teams, currentMatchday(tournament, stored));
	const pdf = await schedulePdf(tournament, teams, matches);
	const name = tournament.name.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
	return new Response(pdf, {
		headers: {
			'Content-Type': 'application/pdf',
			'Content-Disposition': `attachment; filename="Spielplan-${name || tournament.id}.pdf"`,
			'Cache-Control': 'no-store'
		}
	});
}
