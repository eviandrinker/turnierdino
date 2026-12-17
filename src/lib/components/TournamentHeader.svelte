<script>
	import TournamentName from '#lib/components/TournamentName.svelte';
	import Award from '#lib/components/Award.svelte';
	import TournamentQr from '#lib/components/TournamentQr.svelte';
	let { tournament, status, winnerName = null, canEdit = false, hasMatches = false } = $props();
	const modes = { liga: 'Liga', gruppen_ko: 'Gruppen + K.-o.', ko: 'Nur K.-o.' };
	const createdDate = $derived(new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich' }).format(new Date(tournament.createdAt)));
</script>

<header class="tournament-header">
	<div class="heading">
		<h1><TournamentName name={tournament.name} /></h1>
		{#if hasMatches}
			<div class="presentation-tools">
				<a class="present" href={`/turnier/${tournament.id}/spielplan.pdf`} download>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
						<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
					</svg>
					Spielplan als PDF
				</a>
				<TournamentQr id={tournament.id} />
				<a class="present" target="_blank" rel="noopener" href={`/turnier/${tournament.id}/praesentation`}>
					<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
						<path d="M2 3h20M4 3v13h16V3M12 16v5m-5 0 5-5 5 5"/>
						<path d="M10 7v5l4-2.5Z" fill="currentColor"/>
					</svg>
					Präsentationsmodus
				</a>
				<button type="button" popovertarget="presentation-info" aria-label="Wozu dient der Präsentationsmodus?">
					<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
						<circle cx="12" cy="12" r="9" />
						<path d="M12 11v5" stroke-linecap="round" />
						<circle cx="12" cy="7.8" r="1.2" fill="currentColor" stroke="none" />
					</svg>
				</button>
				<div id="presentation-info" popover="auto">
					<strong>Für Beamer und grosse Bildschirme</strong>
					Die Ansicht öffnet sich in einem neuen Tab. So kann das Publikum Spiele und Resultate live verfolgen,
					während du hier weiterarbeitest. Die Anzeige aktualisiert sich alle fünf Sekunden.
				</div>
			</div>
		{/if}
	</div>
	<div class="tournament-meta">
		<p>{modes[tournament.mode]} · Erstellt am {createdDate} · Start {tournament.startTime ?? 'noch offen'}{tournament.startTime ? ' Uhr' : ''}</p>
		<span class="status" aria-live="polite">{status}</span>
	</div>
	<div class="celebration">
	{#if winnerName !== null}
		<div class="winner" role="status">
			<span class="winner-label">Turniersieger</span>
			<strong>{winnerName}</strong>
		</div>
	{/if}
	<Award id={tournament.id} title={tournament.name} winner={winnerName} />
	</div>
	{#if canEdit && tournament.teamEntry === 'code'}<a href={`/turnier/${tournament.id}/code`}>Code zum Teilen</a>{/if}
</header>

<style>
	.tournament-header { margin-bottom: 32px; }
	.heading { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 8px; }
	.presentation-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
	button { display: grid; place-items: center; width: 44px; height: 44px; border: 0; background: transparent; color: inherit; cursor: pointer; anchor-name: --info-button; }
	button:hover, button:has(+ :popover-open) { background: var(--color-surface); }
	#presentation-info { width: min(22rem, 100vw - 40px); padding: 18px; border: 1px solid; font-size: .95rem; line-height: 1.5; box-shadow: 0 6px 24px #0001; }
	#presentation-info strong { display: block; margin-bottom: 6px; }
	@supports (top: anchor(bottom)) {
		#presentation-info { position-anchor: --info-button; inset: auto; top: calc(anchor(bottom) + 8px); left: clamp(20px, anchor(right) - 22rem, 100vw - 22rem - 20px); margin: 0; position-try-fallbacks: flip-block; }
	}
	.present { display: inline-flex; align-items: center; gap: 9px; min-height: 44px; padding: 0 16px; border: 1px solid; font-size: .9rem; font-weight: 650; text-decoration: none; }
	.present:hover { background: var(--color-button-hover); color: var(--color-button-text); }
	h1 { font-size: 40px; line-height: 1.15; margin: 0; overflow-wrap: anywhere; }
	.tournament-meta { display: flex; align-items: center; gap: 12px; font-size: 0.875rem; }
	.tournament-meta p { margin: 0; }
	.status { flex-shrink: 0; padding: 4px 8px; background: var(--color-surface); font-weight: 700; }
	.celebration { display: flex; align-items: center; gap: 8px; }
	.celebration:has(.winner) { margin-top: 16px; padding: 16px 12px 16px 20px; border: 1px solid var(--color-text); max-width: 640px; }
	.winner { flex: 1; min-width: 0; }
	.winner-label { display: block; margin-bottom: 6px; font-size: 0.75rem; }
	.winner strong { display: block; font-size: 28px; line-height: 1.2; font-weight: 800; overflow-wrap: anywhere; }
	.tournament-header > a { display: inline-block; margin-top: 8px; font-size: 0.875rem; }
	@media (max-width: 767px) {
		h1 { font-size: 32px; }
		.tournament-meta { flex-wrap: wrap; gap: 6px 10px; }
		.winner strong { font-size: 24px; }
	}
</style>
