<script>
	import TournamentName from '#lib/components/TournamentName.svelte';
	import Award from '#lib/components/Award.svelte';
	import TournamentQr from '#lib/components/TournamentQr.svelte';
	import { onMount } from 'svelte';
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();
	let tick = $state(0);
	let offline = $state(false);
	let full = $state(false);
	let supported = $state(false);
	let message = $state('');
	const current = $derived(data.current[tick % data.current.length]);
	const next = $derived(data.upcoming[tick % data.upcoming.length]);
	const table = $derived(data.tables[tick % data.tables.length]);

	onMount(() => {
		supported = document.fullscreenEnabled;
		let loading = false;
		async function refresh() {
			if (document.hidden || loading) return;
			loading = true;
			try {
				await invalidateAll();
				offline = false;
			} catch {
				offline = true;
			} finally {
				loading = false;
			}
		}
		const poll = setInterval(refresh, 5000);
		const rotate = setInterval(() => { if (!document.hidden) tick++; }, 10000);
		document.addEventListener('visibilitychange', refresh);
		return () => {
			clearInterval(poll);
			clearInterval(rotate);
			document.removeEventListener('visibilitychange', refresh);
		};
	});

	async function toggle() {
		message = '';
		try {
			if (document.fullscreenElement) await document.exitFullscreen();
			else await document.documentElement.requestFullscreen();
		} catch {
			message = 'Vollbild konnte nicht umgeschaltet werden.';
		}
	}
</script>

<svelte:document onfullscreenchange={() => full = !!document.fullscreenElement} />
<svelte:head><title>{data.name} – Präsentationsmodus</title></svelte:head>

{#snippet fixtures(sheet, count)}
	<h2>{sheet.title} {#if count > 1}<small>{tick % count + 1} / {count}</small>{/if}</h2>
	{#each sheet.rows as game}
		<article>
			<small>{game.info}</small>
			<div><strong>{game.a}</strong><b>{game.score}</b><strong>{game.b}</strong></div>
		</article>
	{/each}
{/snippet}

<div class="screen">
	<header>
		<img src="/logo.png" alt="Turnierdino" />
		<h1><TournamentName name={data.name} /></h1>
		<span role="status">{offline ? 'Aktualisierung unterbrochen' : data.winner ? 'Abgeschlossen' : '● LIVE'}</span>
		<nav aria-label="Präsentation">
			<TournamentQr id={data.id} />
			{#if supported}
				<button onclick={toggle} aria-label={full ? 'Vollbild verlassen' : 'Vollbild'} title={full ? 'Vollbild verlassen' : 'Vollbild'}>
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path d={full ? 'M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5' : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'}/>
					</svg>
				</button>
			{/if}
			<a href={`/turnier/${data.id}`} data-sveltekit-reload aria-label="Präsentation beenden und zur Turnierseite zurückkehren">
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
				Beenden
			</a>
		</nav>
	</header>
	{#if message}<p role="alert">{message}</p>{/if}
	<aside class:finished={!!data.winner}>
		{#if data.winner}Turniersieger <strong>{data.winner}</strong>{/if}
		<Award id={data.id} title={data.name} winner={data.winner} />
	</aside>
	{#if current}
		<div class="columns">
			<section>
				{@render fixtures(current, data.current.length)}
				{#if next}
					<div class="next">Als Nächstes</div>
					{@render fixtures(next, data.upcoming.length)}
				{/if}
			</section>
			<section>
				{#if table}
					<h2>{table.title} {#if data.tables.length > 1}<small>{tick % data.tables.length + 1} / {data.tables.length}</small>{/if}</h2>
					<table>
						<thead><tr><th>#</th><th>Team</th><th>Sp.</th><th>Diff.</th><th>Pkt.</th></tr></thead>
						<tbody>
							{#each table.rows as row}
								<tr class:first={row.rank === 1}>
									<td>{row.rank}</td><td>{row.name}</td><td>{row.played}</td>
									<td>{row.difference > 0 ? '+' : ''}{row.difference}</td><td><strong>{row.points}</strong></td>
								</tr>
							{/each}
						</tbody>
					</table>
				{:else}
					<h2>Beendete Spiele</h2>
					{#each data.rounds as round}
						<p class:first={round.label === current.title}>{round.label} <strong>{round.finished} / {round.total}</strong></p>
					{/each}
				{/if}
			</section>
		</div>
	{:else}
		<p>Der Spielplan wird noch vorbereitet.</p>
	{/if}
</div>

<style>
	.screen { padding: 2.5vh 3vw; font-size: clamp(18px, min(1.7vw, 3vh), 56px); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
	header, h2, p, aside { display: flex; align-items: center; gap: 1em; justify-content: space-between; }
	header { border-bottom: 1px solid #ccc; padding-bottom: 2vh; flex-wrap: wrap; }
	img { height: 2.3em; }
	h1 { margin: 0; flex: 1; max-width: none; font-size: 1.85em; }
	span, button, a, small, .next { font-size: .75em; font-weight: 650; }
	nav { display: flex; flex-wrap: wrap; gap: 8px; }
	button, a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; gap: .4em; text-decoration: none; }
	svg { width: 1.3em; height: 1.3em; fill: none; stroke: currentColor; stroke-width: 2; }
	a { background: black; color: white; padding: .55em 1em; }
	a:hover { background: #333; }
	@media (max-width: 720px) { h1 { flex-basis: 70%; } }
	button { padding: .5em 1em; border: 1px solid; background: white; cursor: pointer; }
	.columns { display: grid; gap: 4vw; margin: 4vh 0 1vh; }
	section { min-width: 0; }
	h2 { font-size: 1.2em; margin: 0 0 1vh; }
	article { padding: 1vh 0; border-top: 1px solid #ddd; }
	small, .next { display: block; color: #555; text-align: center; }
	.next { margin: 2vh 0 .5vh; text-align: left; text-transform: uppercase; letter-spacing: .12em; font-size: .62em; }
	article div { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: .6em; }
	article strong:first-child { text-align: right; }
	b { min-width: 3.6em; background: #f2f2f2; font-size: 1.2em; text-align: center; }
	table { border-collapse: collapse; width: 100%; text-align: right; }
	td, th, p { padding: 1.65vh .55em; border-bottom: 1px solid #ccc; }
	th { font-size: .75em; color: #555; }
	@media (max-width: 520px) { td, th { padding-inline: .25em; } }
	:is(th,td):nth-child(2) { text-align: left; width: 100%; }
	:is(th,td):not(:nth-child(2)) { white-space: nowrap; }
	.first, aside, button:hover { background: black; color: white; }
	aside.finished { flex-wrap: wrap; margin-top: 2vh; padding: 1vh 1em; }
	aside strong { font-size: 1.65em; }
	@media (min-width: 850px) { .columns { grid-template-columns: 1.15fr 1fr; } }
</style>
