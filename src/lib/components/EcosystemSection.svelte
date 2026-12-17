<script lang="ts">
	import {
		ESSIA_PRODUCTS,
		getProductById,
		liveUrlFor,
		type ProductId
	} from '#lib/data/ecosystem.js';
	import DisciplineSandbox from './DisciplineSandbox.svelte';
	import ProductGlyph from './ProductGlyph.svelte';

	let selectedId = $state<ProductId>('eidos');
	let selectedProduct = $derived(getProductById(selectedId));
	let liveUrl = $derived(liveUrlFor(selectedProduct, __ESSIA_BASE__));

	function handlePointerMove(event: PointerEvent) {
		const target = event.currentTarget as HTMLElement | null;
		if (!target) return;
		const rect = target.getBoundingClientRect();
		const x = ((event.clientX - rect.left) / rect.width) * 100;
		const y = ((event.clientY - rect.top) / rect.height) * 100;
		target.style.setProperty('--mx', `${x.toFixed(1)}%`);
		target.style.setProperty('--my', `${y.toFixed(1)}%`);
	}
</script>

<section id="ecosistema" class="ecosystem" aria-labelledby="ecosystem-title">
	<div class="essia-container ecosystem-inner">
		<header class="section-header">
			<span class="eyebrow-stamp section-eyebrow">
				<span aria-hidden="true">✦</span>
				<span>El ecosistema · Ignición progresiva</span>
			</span>
			<h2 id="ecosystem-title" class="section-title">
				Seis disciplinas bajo una misma
				<span class="editorial-accent accent-gold">raíz</span>
			</h2>
			<p class="section-lead">
				Presentamos la familia completa con total transparencia: <strong>ESSIA Eidos</strong> es el primer
				instrumento, ya en línea y en desarrollo activo; los cinco restantes forman el horizonte planificado
				de ESSIA. Selecciona cada lente para explorar su propósito.
			</p>
		</header>

		<!-- Visor Focal Óptico del Instrumento Seleccionado -->
		<article
			class="focal-stage"
			class:focal-stage--active={selectedProduct.status === 'active-development'}
			aria-live="polite"
		>
			<div class="focal-copy">
				<div
					class="status-badge"
					class:status-badge--active={selectedProduct.status === 'active-development'}
				>
					<span aria-hidden="true">
						{selectedProduct.status === 'active-development' ? '✦' : '◇'}
					</span>
					<span>{selectedProduct.statusLabel}</span>
				</div>

				<div class="focal-heading">
					<span class="focal-index">{selectedProduct.index}</span>
					<h3 class="focal-name">{selectedProduct.name}</h3>
				</div>

				<p class="focal-discipline">{selectedProduct.discipline}</p>
				<p class="focal-etymology">{selectedProduct.etymology}</p>
				<p class="focal-summary">{selectedProduct.summary}</p>

				<p class="honesty-callout">
					<strong>Estado real:</strong>
					{selectedProduct.honestyNote}
				</p>

				{#if liveUrl}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
					<a href={liveUrl} class="essia-btn essia-btn--primary" rel="noopener">
						<span>Abrir {selectedProduct.name}</span>
						<span aria-hidden="true">↗</span>
					</a>
				{/if}
			</div>

			<div class="focal-craft">
				<DisciplineSandbox productId={selectedProduct.id} />
			</div>
		</article>

		<!-- Constelación de las 6 Lentes Ópticas -->
		<div class="lens-grid" role="group" aria-label="Selector de los seis instrumentos de ESSIA">
			{#each ESSIA_PRODUCTS as product (product.id)}
				{@const isSelected = product.id === selectedId}
				{@const isActiveDev = product.status === 'active-development'}
				<button
					type="button"
					class="optical-lens"
					class:optical-lens--selected={isSelected}
					class:optical-lens--active={isActiveDev}
					aria-pressed={isSelected}
					onpointermove={handlePointerMove}
					onclick={() => (selectedId = product.id)}
				>
					<div class="lens-top">
						<span class="lens-index">{product.index}</span>
						<span class="lens-state" class:lens-state--active={isActiveDev}>
							<span class="lens-dot" aria-hidden="true"></span>
							<span>{product.statusShort}</span>
						</span>
					</div>

					<div class="lens-body">
						<ProductGlyph id={product.id} active={isActiveDev || isSelected} size={46} />
						<div class="lens-meta">
							<span class="lens-name">{product.name}</span>
							<span class="lens-discipline">{product.discipline}</span>
						</div>
					</div>
				</button>
			{/each}
		</div>
	</div>
</section>

<style>
	.ecosystem {
		padding-top: clamp(1.5rem, 3vw, 2.5rem);
		padding-bottom: var(--section-pad);
	}

	.ecosystem-inner {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
	}

	.section-header {
		max-width: 44rem;
		margin-inline: auto;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.85rem;
	}

	.section-eyebrow {
		color: var(--essia-gold-soft);
	}

	.section-title {
		font-size: var(--text-3xl);
		font-weight: 300;
		line-height: 1.12;
		letter-spacing: -0.02em;
		color: var(--essia-ink-light);
	}

	.accent-gold {
		color: var(--essia-gold-soft);
	}

	.section-lead {
		font-size: var(--text-base);
		line-height: 1.7;
		color: var(--essia-ink-light-secondary);
	}

	.section-lead strong {
		color: var(--essia-ink-light);
		font-weight: 600;
	}

	/* Visor Focal */
	.focal-stage {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		padding: clamp(1.35rem, 3vw, 2.35rem);
		border-radius: var(--radius-lg);
		background: radial-gradient(
			circle at 86% 24%,
			rgba(155, 107, 255, 0.1),
			rgba(23, 17, 43, 0.9) 62%
		);
		border: 1px solid var(--essia-quartz-border);
		transition: border-color var(--duration-base) ease;
	}

	.focal-stage--active {
		background: radial-gradient(
			circle at 86% 24%,
			rgba(243, 196, 118, 0.12),
			rgba(23, 17, 43, 0.92) 62%
		);
		border-color: var(--essia-quartz-border-gold);
	}

	.focal-copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.85rem;
	}

	.status-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.36rem 0.85rem;
		border-radius: var(--radius-pill);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		letter-spacing: 0.04em;
		background: rgba(201, 179, 255, 0.1);
		border: 1px solid rgba(201, 179, 255, 0.28);
		color: var(--essia-lavender-bright);
	}

	.status-badge--active {
		background: rgba(243, 196, 118, 0.14);
		border-color: rgba(243, 196, 118, 0.42);
		color: var(--essia-gold-bright);
	}

	.focal-heading {
		display: flex;
		align-items: baseline;
		gap: 0.75rem;
	}

	.focal-index {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--essia-gold-soft);
	}

	.focal-name {
		font-size: var(--text-2xl);
		font-weight: 400;
		letter-spacing: -0.015em;
		color: var(--essia-ink-light);
	}

	.focal-discipline {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: clamp(1.2rem, 1.05rem + 0.5vw, 1.45rem);
		color: var(--essia-lavender-bright);
		line-height: 1.3;
	}

	.focal-etymology {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-ink-light-muted);
	}

	.focal-summary {
		font-size: var(--text-base);
		line-height: 1.68;
		color: var(--essia-ink-light-secondary);
		max-width: 54ch;
	}

	.honesty-callout {
		margin-top: 0.25rem;
		padding: 0.75rem 0.95rem;
		border-radius: var(--radius-sm);
		background: rgba(250, 245, 236, 0.04);
		border-left: 2px solid var(--essia-gold-soft);
		font-size: var(--text-xs);
		line-height: 1.6;
		color: var(--essia-ink-light-secondary);
	}

	.honesty-callout strong {
		color: var(--essia-ink-light);
	}

	.focal-craft {
		align-self: center;
		width: 100%;
	}

	/* Rejilla de 6 lentes de cuarzo */
	.lens-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.95rem;
	}

	.optical-lens {
		--mx: 50%;
		--my: 50%;
		position: relative;
		text-align: left;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.2rem 1.25rem;
		border-radius: var(--radius-md);
		background:
			radial-gradient(
				circle 14rem at var(--mx) var(--my),
				rgba(243, 196, 118, 0.11),
				transparent 70%
			),
			linear-gradient(160deg, rgba(250, 245, 236, 0.048) 0%, rgba(23, 17, 43, 0.55) 100%);
		border: 1px solid var(--essia-quartz-border);
		transition:
			transform var(--duration-base) var(--ease-optical),
			border-color var(--duration-fast) ease,
			box-shadow var(--duration-base) var(--ease-optical);
	}

	.optical-lens:hover {
		transform: translateY(-2px);
		border-color: var(--essia-quartz-border-gold);
		box-shadow: 0 18px 40px -22px rgba(243, 196, 118, 0.25);
	}

	.optical-lens--active {
		border-color: rgba(243, 196, 118, 0.36);
	}

	.optical-lens--selected {
		border-color: var(--essia-gold-soft);
		box-shadow:
			0 0 0 1px rgba(243, 196, 118, 0.35),
			0 20px 44px -22px rgba(243, 196, 118, 0.28);
	}

	.lens-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.lens-index {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-gold-soft);
	}

	.lens-state {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.2rem 0.6rem;
		border-radius: var(--radius-pill);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		background: rgba(250, 245, 236, 0.04);
		color: var(--essia-ink-light-muted);
	}

	.lens-state--active {
		background: rgba(243, 196, 118, 0.16);
		color: var(--essia-gold-bright);
	}

	.lens-dot {
		width: 0.38rem;
		height: 0.38rem;
		border-radius: 50%;
		background: currentColor;
	}

	.lens-body {
		display: flex;
		align-items: center;
		gap: 0.9rem;
	}

	.lens-meta {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		min-width: 0;
	}

	.lens-name {
		font-size: 1.05rem;
		font-weight: 500;
		color: var(--essia-ink-light);
	}

	.lens-discipline {
		font-size: var(--text-xs);
		line-height: 1.45;
		color: var(--essia-ink-light-secondary);
	}

	@media (min-width: 40rem) {
		.lens-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 62rem) {
		.focal-stage {
			grid-template-columns: 1.15fr 0.85fr;
			align-items: center;
			gap: 2.5rem;
		}

		.lens-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
