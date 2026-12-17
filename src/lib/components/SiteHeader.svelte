<script lang="ts">
	import { NAV_ITEMS, siteAddresses } from '#lib/data/ecosystem.js';
	import EssiaEmblem from './EssiaEmblem.svelte';

	const { eidosApp } = siteAddresses(__ESSIA_BASE__);

	let menuOpen = $state(false);

	function closeMenu() {
		menuOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="header-shell">
	<nav class="optical-dock" aria-label="Navegación principal">
		<a href="#inicio" class="brand-link" aria-label="ESSIA — Ir al inicio" onclick={closeMenu}>
			<EssiaEmblem variant="compact" />
		</a>

		<ul class="nav-links">
			{#each NAV_ITEMS as item (item.id)}
				<li>
					<a href={`#${item.id}`} class="nav-link">{item.label}</a>
				</li>
			{/each}
		</ul>

		<div class="dock-actions">
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
			<a href={eidosApp} class="status-pill" rel="noopener">
				<span class="status-dot" aria-hidden="true"></span>
				<span>Abrir Eidos ↗</span>
			</a>

			<button
				type="button"
				class="menu-toggle"
				aria-expanded={menuOpen}
				aria-controls="mobile-nav-drawer"
				aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
				onclick={() => (menuOpen = !menuOpen)}
			>
				<span class="menu-bars" class:open={menuOpen} aria-hidden="true">
					<span></span>
					<span></span>
				</span>
			</button>
		</div>
	</nav>

	{#if menuOpen}
		<div id="mobile-nav-drawer" class="mobile-drawer">
			<ul class="mobile-links">
				{#each NAV_ITEMS as item (item.id)}
					<li>
						<a href={`#${item.id}`} class="mobile-link" onclick={closeMenu}>{item.label}</a>
					</li>
				{/each}
			</ul>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
			<a href={eidosApp} class="mobile-link" rel="noopener" onclick={closeMenu}>
				Abrir ESSIA Eidos ↗
			</a>
			<a href="#comunidad" class="essia-btn essia-btn--primary mobile-cta" onclick={closeMenu}>
				Participar en la comunidad ✦
			</a>
		</div>
	{/if}
</header>

<style>
	.header-shell {
		position: sticky;
		top: 0;
		z-index: 40;
		padding: 0.9rem var(--gutter) 0;
		pointer-events: none;
	}

	.optical-dock {
		pointer-events: auto;
		width: min(100%, 64rem);
		margin-inline: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.6rem 0.75rem 0.6rem 1.15rem;
		border-radius: var(--radius-pill);
		background: var(--essia-dock-bg);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border: 1px solid rgba(243, 196, 118, 0.24);
		box-shadow:
			0 18px 44px -20px rgba(4, 2, 10, 0.9),
			inset 0 1px 0 rgba(255, 244, 218, 0.14);
	}

	.brand-link {
		display: inline-flex;
		align-items: center;
		padding-block: 0.15rem;
	}

	.nav-links {
		display: none;
		align-items: center;
		gap: 1.5rem;
	}

	.nav-link {
		font-size: var(--text-sm);
		color: var(--essia-ink-light-secondary);
		transition: color var(--duration-fast) ease;
	}

	.nav-link:hover {
		color: var(--essia-ink-light);
	}

	.dock-actions {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.status-pill {
		display: none;
		align-items: center;
		gap: 0.45rem;
		padding: 0.42rem 0.85rem;
		border-radius: var(--radius-pill);
		background: rgba(243, 196, 118, 0.11);
		border: 1px solid rgba(243, 196, 118, 0.34);
		color: var(--essia-gold-bright);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		white-space: nowrap;
		transition: background-color var(--duration-fast) ease;
	}

	.status-pill:hover {
		background: rgba(243, 196, 118, 0.18);
	}

	.status-dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background-color: var(--essia-gold-soft);
		box-shadow: 0 0 10px var(--essia-gold-soft);
	}

	.menu-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.35rem;
		height: 2.35rem;
		border-radius: 50%;
		border: 1px solid var(--essia-quartz-border);
		background: rgba(250, 245, 236, 0.04);
	}

	.menu-bars {
		display: flex;
		flex-direction: column;
		gap: 0.32rem;
		width: 1rem;
	}

	.menu-bars span {
		display: block;
		height: 1.5px;
		width: 100%;
		background-color: var(--essia-ink-light);
		transition: transform var(--duration-fast) var(--ease-optical);
	}

	.menu-bars.open span:first-child {
		transform: translateY(3.2px) rotate(45deg);
	}

	.menu-bars.open span:last-child {
		transform: translateY(-3.2px) rotate(-45deg);
	}

	.mobile-drawer {
		pointer-events: auto;
		width: min(100%, 64rem);
		margin: 0.65rem auto 0;
		padding: 1.15rem;
		border-radius: var(--radius-lg);
		background: rgba(17, 11, 34, 0.96);
		backdrop-filter: blur(18px);
		border: 1px solid var(--essia-quartz-border-gold);
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.mobile-links {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.mobile-link {
		display: block;
		padding: 0.65rem 0.75rem;
		border-radius: var(--radius-sm);
		font-size: var(--text-base);
		color: var(--essia-ink-light);
	}

	.mobile-link:hover {
		background: var(--essia-quartz-surface-hover);
	}

	.mobile-cta {
		width: 100%;
	}

	@media (min-width: 48rem) {
		.nav-links {
			display: flex;
		}

		.status-pill {
			display: inline-flex;
		}

		.menu-toggle,
		.mobile-drawer {
			display: none;
		}
	}
</style>
