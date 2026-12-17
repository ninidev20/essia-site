<script lang="ts">
	import {
		ESSIA_PRODUCTS,
		LICENSE_INFO,
		NAV_ITEMS,
		SITE_META,
		siteAddresses
	} from '#lib/data/ecosystem.js';
	import EssiaEmblem from './EssiaEmblem.svelte';

	const { eidosApp } = siteAddresses(__ESSIA_BASE__);
</script>

<footer class="site-footer">
	<div class="essia-container footer-inner">
		<div class="footer-brand">
			<a href="#inicio" aria-label="ESSIA — Volver arriba">
				<EssiaEmblem variant="compact" />
			</a>
			<p class="footer-motto">«{SITE_META.motto}»</p>
			<p class="footer-summary">
				Familia de herramientas creativas open source. Comenzando hoy con ESSIA Eidos, ya en línea y
				en desarrollo activo.
			</p>
		</div>

		<nav class="footer-col" aria-label="Secciones de la página">
			<h2 class="footer-heading">Explorar</h2>
			<ul class="footer-list">
				{#each NAV_ITEMS as item (item.id)}
					<li><a href={`#${item.id}`}>{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="footer-col">
			<h2 class="footer-heading">La familia</h2>
			<ul class="footer-list footer-products">
				{#each ESSIA_PRODUCTS as product (product.id)}
					<li>
						<a href="#ecosistema">
							<span>{product.shortName}</span>
							<span
								class="footer-tag"
								class:footer-tag--active={product.status === 'active-development'}
							>
								{product.status === 'active-development' ? 'Activo' : 'Horizonte'}
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<div class="footer-col">
			<h2 class="footer-heading">Código y comunidad</h2>
			<ul class="footer-list">
				<li>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
					<a href={eidosApp} rel="noopener">ESSIA Eidos en línea ↗</a>
				</li>
				<li>
					<a
						href="https://github.com/ninidev20/essia-site"
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub · essia-site ↗
					</a>
				</li>
				<li>
					<a
						href="https://github.com/ninidev20/essia-eidos"
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub · essia-eidos ↗
					</a>
				</li>
				<li>
					<a href="https://discord.gg/rSGZqsykDk" target="_blank" rel="noopener noreferrer">
						Discord comunitario ↗
					</a>
				</li>
			</ul>
		</div>
	</div>

	<div class="essia-container footer-bottom">
		<span>ESSIA · Proyecto Open Source</span>
		<span>
			Código bajo
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
			<a href={LICENSE_INFO.licenseUrl} target="_blank" rel="noopener noreferrer license">
				{LICENSE_INFO.label}
			</a>
			·
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
			<a href={LICENSE_INFO.sourceUrl} target="_blank" rel="noopener noreferrer">
				Ver el código fuente ↗
			</a>
		</span>
		<span>Origen comunitario vinculado a NiniDev20 · Identidad independiente</span>
	</div>
</footer>

<style>
	.site-footer {
		background-color: var(--essia-twilight-950);
		border-top: 1px solid rgba(212, 191, 255, 0.14);
		padding-top: clamp(3rem, 5vw, 4.25rem);
		padding-bottom: 2rem;
	}

	.footer-inner {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2.25rem;
		padding-bottom: 2.5rem;
		border-bottom: 1px solid rgba(212, 191, 255, 0.1);
	}

	.footer-brand {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
		max-width: 24rem;
	}

	.footer-motto {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 1.15rem;
		color: var(--essia-gold-soft);
	}

	.footer-summary {
		font-size: var(--text-sm);
		line-height: 1.62;
		color: var(--essia-ink-light-muted);
	}

	.footer-col {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.footer-heading {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--essia-ink-light-muted);
		font-weight: 500;
	}

	.footer-list {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		font-size: var(--text-sm);
		color: var(--essia-ink-light-secondary);
	}

	.footer-list a {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		transition: color var(--duration-fast) ease;
	}

	.footer-list a:hover {
		color: var(--essia-ink-light);
	}

	.footer-products {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem 1.25rem;
	}

	.footer-tag {
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		color: var(--essia-ink-light-muted);
	}

	.footer-tag--active {
		color: var(--essia-gold-soft);
	}

	.footer-bottom {
		padding-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-ink-light-muted);
	}

	.footer-bottom a {
		color: var(--essia-gold-soft);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.footer-bottom a:hover {
		color: var(--essia-ink-light);
	}

	@media (min-width: 48rem) {
		.footer-inner {
			grid-template-columns: 1.3fr 0.65fr 1fr 0.95fr;
			gap: 2.25rem;
		}
	}
</style>
