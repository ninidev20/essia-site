<script lang="ts">
	import { SITE_META, siteAddresses } from '#lib/data/ecosystem.js';
	import EssiaEmblem from './EssiaEmblem.svelte';

	const { eidosApp } = siteAddresses(__ESSIA_BASE__);
</script>

<section id="inicio" class="hero" aria-labelledby="hero-title">
	<div class="hero-ambient" aria-hidden="true"></div>

	<div class="essia-container hero-inner">
		<div class="emblem-stage">
			<EssiaEmblem variant="hero" />
		</div>

		<p class="eyebrow-stamp motto-pill">
			<span class="spark" aria-hidden="true">✦</span>
			<span>{SITE_META.motto}</span>
		</p>

		<h1 id="hero-title" class="hero-title">
			Instrumentos creativos abiertos, forjados con
			<span class="editorial-accent accent-gold">luz</span>,
			<span class="editorial-accent accent-lavender">identidad</span>
			y libertad humana.
		</h1>

		<p class="hero-lead">
			ESSIA es una familia de herramientas creativas open source concebida para acompañar la
			imaginación de las personas —sin cajas negras, sin ataduras corporativas y construyéndose en
			público desde su primer instrumento.
		</p>

		<div class="hero-actions">
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
			<a href={eidosApp} class="essia-btn essia-btn--primary" rel="noopener">
				<span>Probar ESSIA Eidos</span>
				<span aria-hidden="true">↗</span>
			</a>
			<a href="#ecosistema" class="essia-btn essia-btn--ghost">
				<span>Explorar los seis instrumentos</span>
				<span aria-hidden="true">✦</span>
			</a>
			<a href="#filosofia" class="essia-btn essia-btn--ghost">Leer la filosofía de ESSIA</a>
		</div>

		<dl class="hero-facts" aria-label="Resumen transparente del proyecto">
			<div class="fact-item">
				<dt>Familia contemplada</dt>
				<dd>6 herramientas creativas</dd>
			</div>
			<div class="fact-item">
				<dt>Foco actual</dt>
				<dd>ESSIA Eidos · v0 en línea</dd>
			</div>
			<div class="fact-item">
				<dt>Principio</dt>
				<dd>100% Software Abierto</dd>
			</div>
		</dl>

		<!-- Horizonte orbital derivado del arco inferior del emblema -->
		<div class="orbital-horizon" aria-hidden="true">
			<svg viewBox="0 0 960 88" preserveAspectRatio="none">
				<defs>
					<linearGradient id="hero-horizon-grad" x1="0%" y1="50%" x2="100%" y2="50%">
						<stop offset="0%" stop-color="#8b52ff" stop-opacity="0" />
						<stop offset="22%" stop-color="#a675ff" stop-opacity="0.52" />
						<stop offset="50%" stop-color="#f6ca78" stop-opacity="0.95" />
						<stop offset="78%" stop-color="#a675ff" stop-opacity="0.52" />
						<stop offset="100%" stop-color="#8b52ff" stop-opacity="0" />
					</linearGradient>
				</defs>
				<path
					d="M 24 76 Q 480 -14, 936 76"
					fill="none"
					stroke="url(#hero-horizon-grad)"
					stroke-width="1.5"
				/>
				<circle cx="480" cy="31" r="4.2" fill="#f6ca78" />
				<line
					x1="480"
					y1="36"
					x2="480"
					y2="88"
					stroke="#f3c476"
					stroke-opacity="0.45"
					stroke-width="1"
				/>
			</svg>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		padding-top: clamp(2rem, 5vw, 4rem);
		padding-bottom: clamp(2rem, 4vw, 3.5rem);
		overflow: clip;
	}

	.hero-ambient {
		position: absolute;
		inset: -6rem 0 auto;
		height: 36rem;
		pointer-events: none;
		background: radial-gradient(
			ellipse 54% 46% at 50% 28%,
			rgba(243, 196, 118, 0.13) 0%,
			rgba(155, 107, 255, 0.11) 44%,
			transparent 74%
		);
	}

	.hero-inner {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}

	.emblem-stage {
		width: 100%;
		margin-bottom: 1.25rem;
	}

	.motto-pill {
		padding: 0.42rem 1rem;
		border-radius: var(--radius-pill);
		background: rgba(250, 245, 236, 0.04);
		border: 1px solid rgba(243, 196, 118, 0.3);
		color: var(--essia-gold-soft);
		margin-bottom: 1.4rem;
	}

	.spark {
		color: var(--essia-gold-bright);
	}

	.hero-title {
		max-width: 19ch;
		font-size: var(--text-hero);
		font-weight: 300;
		line-height: 1.09;
		letter-spacing: -0.024em;
		color: var(--essia-ink-light);
	}

	.accent-gold {
		color: var(--essia-gold-soft);
	}

	.accent-lavender {
		color: var(--essia-lavender-bright);
	}

	.hero-lead {
		margin-top: 1.45rem;
		max-width: 58ch;
		font-size: var(--text-lg);
		line-height: 1.68;
		color: var(--essia-ink-light-secondary);
	}

	.hero-actions {
		margin-top: 2rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.85rem;
	}

	.hero-facts {
		margin-top: 2.75rem;
		width: min(100%, 48rem);
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(11.5rem, 1fr));
		gap: 1rem;
		padding: 1.15rem 1.25rem;
		border-radius: var(--radius-md);
		background: var(--essia-quartz-surface);
		border: 1px solid rgba(212, 191, 255, 0.14);
	}

	.fact-item {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.fact-item dt {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--essia-ink-light-muted);
	}

	.fact-item dd {
		margin: 0;
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--essia-ink-light);
	}

	.orbital-horizon {
		margin-top: 2.25rem;
		width: min(100%, 58rem);
	}

	.orbital-horizon svg {
		width: 100%;
		height: 4.5rem;
	}
</style>
