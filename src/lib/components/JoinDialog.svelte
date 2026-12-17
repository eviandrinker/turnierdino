<script>
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { modeLabels } from '../tournament-search.js';

	let { tournament, count, onjoined } = $props();
	const uid = $props.id();
	let dialog = $state();
	let input = $state();
	let name = $state('');
	let message = $state('');
	let nameError = $state('');
	let joined = $state(false);
	let submitting = $state(false);

	export function open() {
		name = '';
		message = '';
		nameError = '';
		dialog.showModal();
		input?.focus();
	}

	// Dieselbe Server-Aktion wie auf der Anmeldeseite, damit Prüfungen und Meldungen identisch sind.
	function submit({ cancel }) {
		if (submitting) { cancel(); return; }
		submitting = true;
		message = '';
		nameError = '';
		return async ({ result }) => {
			submitting = false;
			if (result.type === 'redirect') {
				// Abgelaufene Sitzung: weiter zum Login. Sonst war die Anmeldung erfolgreich.
				if (result.location.startsWith('/login')) return goto(result.location);
				joined = true;
				onjoined();
			} else if (result.type === 'failure') {
				nameError = result.data?.errors?.name ?? '';
				message = result.data?.message ?? '';
			} else {
				message = 'Die Anmeldung konnte nicht gespeichert werden. Bitte versuche es erneut.';
			}
		};
	}
</script>

<dialog bind:this={dialog} aria-labelledby={`join-heading-${uid}`} oncancel={(event) => { if (submitting) event.preventDefault(); }}>
	<h2 id={`join-heading-${uid}`}>{tournament.name}</h2>
	<p>{modeLabels[tournament.mode] ?? tournament.mode} · Start {tournament.startTime ? `${tournament.startTime} Uhr` : 'noch offen'}</p>
	<p class="count">{count} von {tournament.teamCount} Teams angemeldet</p>

	{#if joined}
		<p class="notice" role="status">Dein Team ist angemeldet.</p>
		<div class="button-row">
			<button class="button button-secondary" type="button" onclick={() => dialog.close()}>Schliessen</button>
			<a class="button" href={`/turnier/${tournament.id}`}>Zum Turnier</a>
		</div>
	{:else}
		<form method="POST" action={`/beitreten/${tournament.id}?/register`} use:enhance={submit}>
			<label for={`join-name-${uid}`}>Teamname</label>
			<input id={`join-name-${uid}`} class="text-input" name="name" type="text" required minlength="2" maxlength="40" autocomplete="off"
				bind:this={input} bind:value={name} aria-invalid={nameError ? 'true' : undefined} />
			{#if nameError || message}<p class="field-error" role="alert">{nameError || message}</p>{/if}
			<div class="button-row">
				<button class="button button-secondary" type="button" disabled={submitting} onclick={() => dialog.close()}>Abbrechen</button>
				<button class="button" disabled={submitting}>{submitting ? 'Wird angemeldet …' : 'Team anmelden'}</button>
			</div>
		</form>
	{/if}
</dialog>

<style>
	dialog { width: min(520px, calc(100% - 32px)); max-height: calc(100dvh - 32px); padding: 28px; border: 1px solid var(--color-text); border-radius: 0; background: var(--color-background); color: var(--color-text); text-align: left; overflow-y: auto; }
	dialog::backdrop { background: rgb(0 0 0 / 45%); }
	h2 { margin: 0 0 8px; font-size: 1.5rem; overflow-wrap: anywhere; }
	p { margin: 0 0 8px; line-height: 1.6; }
	.count { font-weight: 700; margin-bottom: 24px; }
	label { display: block; margin-bottom: 8px; font-weight: 600; }
	.notice { padding: 12px 16px; background: var(--color-surface); font-weight: 600; }
	.button-row { margin-top: 24px; }
</style>
