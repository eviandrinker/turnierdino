<script>
	import { shouldCelebrate } from '#lib/award.js';
	import { onDestroy, untrack } from 'svelte';

	let { id, title, winner } = $props();
	let stage = $state();
	let visible = $state(false);
	let timeout;
	// Beim Öffnen eines abgeschlossenen Turniers bleibt die Übersicht sichtbar.
	let previous = untrack(() => ({ id, winner }));

	$effect(() => {
		const changed = previous.id !== id || previous.winner !== winner;
		const finished = shouldCelebrate(previous, { id, winner });
		previous = { id, winner };
		if (changed && stage?.open) stage.close();
		if (finished) play();
	});

	function play() {
		clearTimeout(timeout);
		visible = true;
		stage.showModal();
		timeout = setTimeout(() => stage.close(), 5500);
	}

	function confetti(canvas) {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const ctx = canvas.getContext('2d');
		if (reduced.matches || !ctx) return;
		const width = canvas.clientWidth;
		const height = canvas.clientHeight;
		canvas.width = width;
		canvas.height = height;
		const colours = ['#fff', '#ffdc82', '#c48a2c', '#ffeec4'];
		const pieces = Array.from({ length: 180 }, (_, i) => ({
			right: i % 2, delay: Math.random() * .55,
			speed: .12 + Math.random() * .55, lift: .68 + Math.random() * .57,
			spin: 4 + Math.random() * 10, colour: colours[Math.floor(Math.random() * colours.length)]
		}));
		const start = performance.now() + 460;
		let frame;
		function draw(now) {
			const elapsed = (now - start) / 1000;
			ctx.clearRect(0, 0, width, height);
			if (reduced.matches || !stage?.open) return;
			let remaining = false;
			for (const p of pieces) {
				const t = elapsed - p.delay;
				if (t < 0) {
					remaining = true;
					continue;
				}
				const drift = width * p.speed * (1 - Math.exp(-1.6 * t)) + 12 * Math.sin(t * p.spin);
				const y = height * (.82 - p.lift * t + .31 * t * t);
				if (y > height + 14) continue;
				remaining = true;
				ctx.save();
				ctx.translate(p.right ? width - drift : drift, y);
				ctx.rotate(p.spin * t);
				ctx.fillStyle = p.colour;
				ctx.fillRect(-4, -7, 8 * Math.cos(t * p.spin), 14);
				ctx.restore();
			}
			if (remaining) frame = requestAnimationFrame(draw);
			else stage.close();
		}
		frame = requestAnimationFrame(draw);
		return { destroy: () => cancelAnimationFrame(frame) };
	}

	onDestroy(() => clearTimeout(timeout));
</script>

{#if winner}
	<button class="replay" type="button" onclick={play} aria-haspopup="dialog"
		aria-label="Siegerehrung abspielen" title="Siegerehrung abspielen">
		<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M6 3h12v6a6 6 0 0 1-12 0V3ZM6 5H2v2a5 5 0 0 0 5 5M18 5h4v2a5 5 0 0 1-5 5M12 15v3m-4 3h8m-6-3h4l2 3H8Z"/>
		</svg>
	</button>
{/if}

<dialog bind:this={stage} aria-labelledby="award-label award-title" onclose={() => { clearTimeout(timeout); visible = false; }}>
	{#if visible}
		<canvas use:confetti aria-hidden="true"></canvas>
	{/if}
	<div class="podium">
		<p>{title}</p>
		<svg class="cup" viewBox="0 0 240 216" aria-hidden="true">
			<defs>
				<linearGradient id="medal">
					<stop stop-color="#a3691b"/><stop offset=".25" stop-color="#ffe598"/>
					<stop offset=".41" stop-color="#fff5cf"/><stop offset=".7" stop-color="#dfa842"/>
					<stop offset="1" stop-color="#99570f"/>
				</linearGradient>
			</defs>
			<g fill="none" stroke="#edbd59" stroke-width="9">
				<path d="M74 51H33Q35 112 94 115M166 51H207Q205 112 146 115"/>
			</g>
			<g fill="url(#medal)">
				<path d="M109 125h22q-5 38 25 45H84q30-7 25-45"/>
				<path d="M58 33H182Q178 140 120 140T58 33"/>
				<rect x="52" y="26" width="136" height="12" rx="5"/>
				<path d="M79 175h82l7 21H72Z"/>
			</g>
			<path fill="#714014" d="m120 55 8 17 19 3-14 13 3 19-16-9-16 9 3-19-14-13 19-3Z"/>
			<path fill="#fff0c2" d="m36 4 3 12 11 3-11 3-3 12-3-12-11-3 11-3zm164 100 4 14 13 4-13 4-4 14-4-14-13-4 13-4z"/>
		</svg>
		<div class="label" id="award-label">Turniersieger</div>
		<h2 id="award-title">{winner}</h2>
	</div>
	<form method="dialog"><button>Schliessen</button></form>
</dialog>

<style>
	button { min-height: 44px; color: inherit; border: 1px solid; background: transparent; padding: 8px 14px; font: 600 .95rem system-ui; cursor: pointer; }
	.replay { display: grid; place-items: center; flex: none; width: 44px; padding: 0; border: 0; opacity: .68; }
	.replay:hover, .replay:focus-visible { opacity: 1; background: color-mix(in srgb, currentColor 9%, transparent); }
	button:hover { text-decoration: underline; }
	button:focus-visible { outline-color: currentColor; }
	dialog { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; padding: 0; border: 0; margin: 0; background: radial-gradient(ellipse at 50% 40%, #302719, #090909 65%); color: white; text-align: center; }
	dialog[open] { display: grid; place-items: center; }
	canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
	form { position: fixed; right: 18px; top: 18px; }
	.podium { position: relative; width: 90%; overflow-wrap: anywhere; padding: 80px 0 40px; }
	p { margin: 0; font-size: clamp(1rem, 2.6vmin, 3rem); }
	.cup { display: block; width: min(38vh, 60vw); margin: 2vh auto; }
	.label { color: #ffdc82; font-size: clamp(.9rem, 2.5vmin, 3rem); font-weight: 700; text-transform: uppercase; letter-spacing: .22em; }
	h2 { margin: 1.5vh 0 0; font-size: clamp(2rem, 9vmin, 10rem); line-height: 1.05; letter-spacing: -.04em; text-wrap: balance; }
	@media (prefers-reduced-motion: no-preference) {
		dialog[open] .cup { animation: lift .85s cubic-bezier(.2,.9,.3,1.28) both; }
		dialog[open] h2 { animation: reveal .65s .48s ease-out both; }
	}
	@keyframes lift { from { opacity: 0; transform: translateY(12vh) rotate(-12deg) scale(.45); } }
	@keyframes reveal { from { opacity: 0; transform: translateY(24px) scale(.93); } }
</style>
