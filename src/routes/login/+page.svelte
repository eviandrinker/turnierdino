<script>
	import { enhance } from '$app/forms';
	let { data, form } = $props();
	let saving = $state(false);
</script>
<svelte:head><title>Login – Turnierdino</title></svelte:head>
<div class="account-form">
	<h1>Login</h1>
	<form method="POST" use:enhance={() => {
		saving = true;
		return async ({ update }) => { try { await update({ reset: false }); } finally { saving = false; } };
	}}>
		<label for="email">E-Mail</label>
		<input class="text-input" id="email" name="email" type="email" autocomplete="email" required value={form?.email ?? ''} maxlength="254" />
		<label for="password">Passwort</label>
		<input class="text-input" id="password" name="password" type="password" autocomplete="current-password" required maxlength="1024" />
		{#if form?.message}<p class="login-error" role="alert">{form.message}</p>{/if}
		<button class="button" disabled={saving}>{saving ? 'Wird angemeldet …' : 'Anmelden'}</button>
	</form>
	<p>Noch kein Konto?</p>
	<a class="button button-secondary" href={`/registrieren?ziel=${encodeURIComponent(data.target)}`}>Registrieren</a>
</div>

<style>
	.account-form > p { margin: 32px 0 8px; }
	.account-form > a.button { margin-top: 0; }
	.login-error { padding: 12px 16px; border: 1px solid var(--color-remove); background: #fdecec; color: var(--color-remove-hover); }
</style>
