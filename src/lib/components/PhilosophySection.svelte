<script lang="ts">
	import { OPEN_SOURCE_PRINCIPLES, PHILOSOPHY_PILLARS } from '#lib/data/ecosystem.js';
</script>

<!-- Pliego Editorial en Blanco Cálido Marfil (Códice de Luz): respiración visual y contraste humano -->
<section id="filosofia" class="alabaster-chapter" aria-labelledby="philosophy-title">
	<div class="essia-container chapter-inner">
		<!-- Bloque 1: Filosofía y propuesta de valor -->
		<div class="editorial-split">
			<div class="editorial-lead">
				<span class="eyebrow-stamp eyebrow-gold">
					<span aria-hidden="true">✦</span>
					<span>Filosofía · Por qué existe ESSIA</span>
				</span>
				<h2 id="philosophy-title" class="chapter-title">
					Tecnología al servicio de las personas,
					<span class="editorial-accent accent-amethyst">nunca al revés.</span>
				</h2>
			</div>

			<div class="editorial-body">
				<p>
					ESSIA nace frente a dos extremos que empobrecen la creación digital: el software
					propietario inaccesible y la ola de herramientas genéricas que prometen sustituir la
					sensibilidad humana por automatismos sin alma.
				</p>
				<p>
					Creemos que dar forma a una interfaz, trazar un vector, modelar un volumen o ajustar la
					luz de una escena son actos de identidad y libertad. Por eso construimos una familia de
					instrumentos abiertos diseñados con rigor técnico y respeto por quien crea.
				</p>
			</div>
		</div>

		<ol class="pillars-grid">
			{#each PHILOSOPHY_PILLARS as pillar (pillar.index)}
				<li class="pillar-card">
					<span class="pillar-index">{pillar.index}</span>
					<h3 class="pillar-title">{pillar.title}</h3>
					<p class="pillar-desc">{pillar.description}</p>
				</li>
			{/each}
		</ol>

		<!-- Divisor arquitectónico de 1px con chispa central -->
		<div class="chapter-rule" aria-hidden="true">
			<span></span>
			<span class="rule-spark">✦</span>
			<span></span>
		</div>

		<!-- Bloque 2: Filosofía Open Source -->
		<div id="open-source" class="opensource-block" aria-labelledby="opensource-title">
			<div class="opensource-header">
				<span class="eyebrow-stamp eyebrow-amethyst">
					<span>Código Abierto · Libertad y accesibilidad</span>
				</span>
				<h2 id="opensource-title" class="opensource-title">
					Abierto desde el primer trazo, hecho para perdurar.
				</h2>
				<p class="opensource-lead">
					El software libre no es un añadido de marketing en ESSIA: es la condición indispensable
					para que las herramientas creativas sean transparentes, auditables y accesibles para
					estudiantes, creadores independientes y equipos por igual.
				</p>
			</div>

			<div class="principles-grid">
				{#each OPEN_SOURCE_PRINCIPLES as item (item.code)}
					<article class="principle-card">
						<span class="principle-code">{item.code}</span>
						<h3 class="principle-title">{item.title}</h3>
						<p class="principle-desc">{item.description}</p>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.alabaster-chapter {
		background-color: var(--essia-alabaster-100);
		color: var(--essia-ink-dark);
		padding-block: var(--section-pad);
		background-image: radial-gradient(rgba(27, 20, 41, 0.045) 1px, transparent 0);
		background-size: 22px 22px;
	}

	.chapter-inner {
		display: flex;
		flex-direction: column;
		gap: clamp(2.5rem, 5vw, 4rem);
	}

	.editorial-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
		align-items: start;
	}

	.editorial-lead {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.eyebrow-gold {
		color: var(--essia-gold-ink);
	}

	.eyebrow-amethyst {
		color: var(--essia-amethyst-ink);
	}

	.chapter-title {
		font-size: var(--text-3xl);
		font-weight: 400;
		line-height: 1.1;
		letter-spacing: -0.02em;
		color: var(--essia-ink-dark);
	}

	.accent-amethyst {
		color: var(--essia-amethyst-ink);
	}

	.editorial-body {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		font-size: var(--text-lg);
		line-height: 1.72;
		color: var(--essia-ink-dark-secondary);
	}

	.pillars-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	.pillar-card {
		padding: 1.5rem;
		border-radius: var(--radius-md);
		background-color: var(--essia-alabaster-200);
		border: 1px solid var(--essia-alabaster-border);
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.pillar-index {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-gold-ink);
	}

	.pillar-title {
		font-size: 1.12rem;
		font-weight: 600;
		color: var(--essia-ink-dark);
	}

	.pillar-desc {
		font-size: var(--text-sm);
		line-height: 1.66;
		color: var(--essia-ink-dark-secondary);
	}

	.chapter-rule {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 1rem;
	}

	.chapter-rule span:first-child,
	.chapter-rule span:last-child {
		height: 1px;
		background-color: var(--essia-alabaster-border);
	}

	.rule-spark {
		color: var(--essia-gold-ink);
		font-size: var(--text-sm);
	}

	.opensource-block {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		scroll-margin-top: 5.5rem;
	}

	.opensource-header {
		max-width: 44rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.opensource-title {
		font-size: var(--text-2xl);
		font-weight: 400;
		line-height: 1.15;
		letter-spacing: -0.015em;
		color: var(--essia-ink-dark);
	}

	.opensource-lead {
		font-size: var(--text-base);
		line-height: 1.7;
		color: var(--essia-ink-dark-secondary);
	}

	.principles-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	.principle-card {
		padding: 1.45rem;
		border-radius: var(--radius-md);
		background-color: rgba(255, 255, 255, 0.72);
		border: 1px solid var(--essia-alabaster-border);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.principle-code {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		letter-spacing: 0.08em;
		color: var(--essia-amethyst-ink);
	}

	.principle-title {
		font-size: 1.08rem;
		font-weight: 600;
		color: var(--essia-ink-dark);
	}

	.principle-desc {
		font-size: var(--text-sm);
		line-height: 1.66;
		color: var(--essia-ink-dark-secondary);
	}

	@media (min-width: 52rem) {
		.editorial-split {
			grid-template-columns: 0.95fr 1.05fr;
			gap: 3rem;
		}

		.pillars-grid,
		.principles-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
