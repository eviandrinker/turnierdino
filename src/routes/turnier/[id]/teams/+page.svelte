<script>
	import TournamentName from '#lib/components/TournamentName.svelte';
	import { enhance } from '$app/forms';
	let { data, form } = $props();
	let saving = $state(false);
</script>

<svelte:head><title>Teams – {data.tournament.name} – Turnierdino</title></svelte:head>
<h1 class="tournament-title"><TournamentName name={data.tournament.name} /></h1>
<h2 class="tournament-step">2/3 · Teams</h2>
<form method="POST" use:enhance={() => {
	saving = true;
	return async ({ update }) => { try { await update(); } finally { saving = false; } };
}}>
	<fieldset disabled={saving}>
		<legend>Wer trägt die Teams ein?</legend>
		<div class="choices">
			<label><input type="radio" name="teamEntry" value="manuell" checked={form?.teamEntry !== 'code'} /> <span><strong>Ich trage die Teams ein</strong>Gib die Teamnamen im nächsten Schritt ein oder übernimm frühere Teams.</span></label>
			<label><input type="radio" name="teamEntry" value="code" checked={form?.teamEntry === 'code'} /> <span><strong>Die Teams melden sich selbst an</strong>Teile nach der Planung den Zahlencode oder QR-Code mit den Teams.</span></label>
		</div>
		{#if form?.message}<p role="alert">{form.message}</p>{/if}
		<button class="button" type="submit">{saving ? 'Wird gespeichert …' : 'weiter'}</button>
	</fieldset>
</form>

<style>
	fieldset { border: 0; padding: 0; margin: 0; }
	legend { font-size: 1.5rem; font-weight: 600; }
	.choices { display: grid; max-width: 800px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr)); gap: 16px; margin: 28px 0 48px; }
	label:has(:checked) { box-shadow: inset 0 0 0 1px; background: var(--color-surface); }
	strong { display: block; margin-bottom: 6px; }
	label { padding: 20px; line-height: 1.45; border: 1px solid; display: flex; align-items: center; gap: 12px; min-height: 44px; cursor: pointer; }
	input { flex: none; width: 22px; height: 22px; accent-color: var(--color-text); }
</style>
