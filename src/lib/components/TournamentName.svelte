<script>
	let { name } = $props();
</script>

<span class="name">
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">
		<path d="M6 3h12v6a6 6 0 0 1-12 0V3ZM6 5H2v2a5 5 0 0 0 5 5M18 5h4v2a5 5 0 0 1-5 5M12 15v4M7 21h10M9 19h6"/>
	</svg>
	<span><span class="visually-hidden">Turnier: </span>{name}</span>
</span>

<style>
	.name { display: flex; align-items: flex-start; gap: .3em; overflow-wrap: anywhere; }
	svg { flex: none; width: .9em; height: .9em; margin-top: .1em; }
</style>
