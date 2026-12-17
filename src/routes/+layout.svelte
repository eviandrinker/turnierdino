<script>
	import '../app.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';

	let { children, data } = $props();
	let menuOpen = $state(false);
	let menuButton = $state();

	function closeMenu(event) {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false;
			menuButton?.focus();
		}
	}
</script>

<svelte:window onkeydown={closeMenu} />

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if page.route.id === '/turnier/[id]/praesentation'}
	<main style="padding:0">{@render children()}</main>
{:else}
<header class="container">
	<a class="brand" href="/" onclick={() => (menuOpen = false)}>
		<img src="/logo.png" alt="" width="64" height="64" />
		<span>Turnierdino.</span>
	</a>
	<button
		class="button menu-toggle"
		type="button"
		bind:this={menuButton}
		aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}
		aria-expanded={menuOpen}
		aria-controls="navigation"
		onclick={() => (menuOpen = !menuOpen)}
	>
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
			<path d={menuOpen ? 'M6 6l12 12M6 18L18 6' : 'M3 6h18M3 12h18M3 18h18'} />
		</svg>
	</button>
	<nav id="navigation" aria-label="Hauptnavigation" class:open={menuOpen}>
		<a href="/suchen" onclick={() => (menuOpen = false)}>Turnier suchen</a>
		<a href="/beitreten" onclick={() => (menuOpen = false)}>Turnier beitreten</a>
		{#if data.user}
			<a href="/meine-turniere" onclick={() => (menuOpen = false)}>Meine Turniere</a>
			<details class="user-menu">
				<summary>{data.user.name}</summary>
				<form method="POST" action="/abmelden"><button class="button" type="submit">Abmelden</button></form>
			</details>
		{:else}
			<a class="button" href="/login" onclick={() => (menuOpen = false)}>Login</a>
		{/if}
	</nav>
</header>

<main class="container">
	{@render children()}
</main>
{/if}

<style>
	.user-menu { position: relative; }
	.user-menu summary { cursor: pointer; font-weight: 600; padding-block: 14px; max-width: 180px; overflow-wrap: anywhere; }
	.user-menu form { position: absolute; right: 0; top: 100%; z-index: 10; padding: 12px; background: var(--color-background); border: 1px solid var(--color-text); }

	header { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-block: 24px; }
	.brand { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; }
	.brand img { width: auto; height: 64px; object-fit: contain; }
	.brand span { font-size: clamp(1.25rem, 2.5vw, 1.75rem); font-weight: 800; letter-spacing: -0.04em; }
	nav { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 20px; }
	nav a { text-decoration: none; font-weight: 600; }
	nav a:not(.button):hover { text-decoration: underline; text-underline-offset: 5px; }
	.menu-toggle { display: none; padding: 12px; }
	@media (max-width: 767px) {
		header { flex-wrap: wrap; gap: 16px; }
		.menu-toggle { display: inline-flex; }
		nav { display: none; width: 100%; align-items: stretch; gap: 8px; }
		nav.open { display: flex; flex-direction: column; }
		nav a { padding: 16px; }
		.user-menu summary { max-width: none; padding: 16px; }
		.user-menu form { position: static; }
	}
</style>
