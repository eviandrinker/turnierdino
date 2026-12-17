<script>
	import { page } from '$app/state';
	import { tournamentLink, tournamentQr } from '#lib/tournament-qr.js';

	let { id, join = false } = $props();
	let dialog;
	let image = $state('');
	let failed = $state(false);
	const link = $derived(tournamentLink(page.url.origin, id, join));
	const local = $derived(['localhost', '127.0.0.1', '[::1]', '0.0.0.0'].includes(page.url.hostname));

	async function open() {
		dialog.showModal();
		failed = false;
		image = '';
		try {
			image = await tournamentQr(page.url.origin, id, join);
		} catch {
			failed = true;
		}
	}
</script>

<button class="trigger" onclick={open} type="button" aria-haspopup="dialog">
	<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
		<path d="M2 2h5v5H2zM13 2h5v5h-5zM2 13h5v5H2zM12 11v4h3v4m-4-2v2m4-7h3v3m0 2v2"/>
	</svg>
	{join ? 'QR-Code zum Beitreten' : 'QR-Code'}
</button>

<dialog bind:this={dialog} aria-labelledby="qr-heading">
	<h2 id="qr-heading">{join ? 'Team anmelden' : 'Turnier live verfolgen'}</h2>
	<p>{join ? 'Scanne den Code mit der Handykamera und melde dein Team nach dem Login direkt an.' : 'Scanne den Code mit der Handykamera und öffne die Turnierseite.'}</p>
	{#if local}
		<p class="warning">Diese Adresse ist nur auf diesem Gerät erreichbar. Öffne das Turnier über die öffentliche Adresse, bevor du den Code teilst.</p>
	{/if}
	{#if image}
		<img src={image} alt={join ? 'QR-Code zur Teamanmeldung' : 'QR-Code zur öffentlichen Turnierseite'} />
	{:else if failed}
		<p role="alert">Der QR-Code konnte nicht erstellt werden. Du kannst den Link direkt teilen.</p>
	{:else}
		<p role="status">QR-Code wird erstellt …</p>
	{/if}
	<a class="url" href={link}>{link}</a>
	<form method="dialog">
		{#if image}<a class="button" download={(join ? 'turnierdino-beitritt-' : 'turnierdino-') + id + '.png'} href={image}>PNG herunterladen</a>{/if}
		<button class="button">Schliessen</button>
	</form>
</dialog>

<style>
	.trigger { min-height: 44px; padding: 0 .85em; display: inline-flex; align-items: center; gap: .5em; border: 1px solid; background: white; color: black; font-size: max(.9rem, .75em); font-weight: 650; cursor: pointer; }
	.trigger:hover { background: #222; color: white; }
	dialog { width: min(94vw, 72vh, 960px); max-width: 94vw; max-height: 94dvh; padding: clamp(16px, 2vh, 40px); border: 0; text-align: center; font-size: clamp(1rem, 2vh, 2rem); }
	dialog::backdrop { background: rgb(0 0 0 / 65%); }
	h2, p { margin: 0 0 .4em; }
	.warning { background: #eee; padding: .5em; font-size: .9em; }
	img { display: block; width: min(100%, 54vh); margin: auto; }
	.url { display: block; padding: 12px 0; min-height: 44px; overflow-wrap: anywhere; font-size: .9em; }
	form { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: .5em; }
	form button { background: white; color: black; border: 1px solid; }
	form button:hover { color: white; }
</style>
