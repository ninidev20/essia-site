<section id="comunidad" class="community" aria-labelledby="community-title">
	<div class="essia-container--narrow community-inner">
		<span class="eyebrow-stamp community-eyebrow">
			<span aria-hidden="true">✦</span>
			<span>Comunidad abierta</span>
		</span>

		<h2 id="community-title" class="community-title">
			Construye los cimientos de ESSIA
			<span class="editorial-accent accent-gold">con nosotros</span>
		</h2>

		<p class="community-lead">
			Una familia de herramientas creativas abiertas solo cobra vida cuando diseñadores,
			desarrolladores y personas curiosas participan desde sus primeras etapas. Ya sea compartiendo
			criterio visual, explorando código o acompañando el nacimiento de <strong>
				ESSIA Eidos
			</strong>, este espacio está abierto para ti.
		</p>

		<div class="contribute-grid">
			<div class="contribute-card">
				<span class="card-tag">01 · Diseño y criterio</span>
				<p>
					Aporta sensibilidad visual, accesibilidad, pruebas de uso e ideas sobre cómo deberían
					sentirse los instrumentos creativos libres.
				</p>
			</div>
			<div class="contribute-card">
				<span class="card-tag">02 · Código y arquitectura</span>
				<p>
					Participa en la construcción progresiva de Eidos y en la base técnica compartida que
					permitirá crecer a toda la familia.
				</p>
			</div>
		</div>

		<div class="community-actions">
			<a
				href="https://discord.gg/rSGZqsykDk"
				target="_blank"
				rel="noopener noreferrer"
				class="essia-btn essia-btn--primary"
			>
				<span>Unirse al Discord de la comunidad</span>
				<span aria-hidden="true">↗</span>
			</a>
			<a
				href="https://github.com/ninidev20/essia-site"
				target="_blank"
				rel="noopener noreferrer"
				class="essia-btn essia-btn--ghost"
			>
				<span>Ver essia-site en GitHub</span>
				<span aria-hidden="true">↗</span>
			</a>
		</div>

		<aside class="origin-note" aria-label="Origen comunitario">
			<span class="origin-spark" aria-hidden="true">✦</span>
			<p>
				<strong>Raíz comunitaria, identidad propia:</strong> ESSIA nace impulsado desde el espacio
				comunitario de <strong>NiniDev20</strong>, creciendo como un proyecto open source
				independiente con voz, arquitectura y propósito propios.
			</p>
		</aside>
	</div>
</section>

<style>
	.community {
		padding-block: var(--section-pad);
		background: radial-gradient(
			ellipse 65% 48% at 50% 0%,
			rgba(155, 107, 255, 0.14) 0%,
			rgba(14, 9, 29, 0.96) 72%
		);
		scroll-margin-top: 4rem;
	}

	.community-inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 1.25rem;
	}

	.community-eyebrow {
		color: var(--essia-lavender-bright);
	}

	.community-title {
		max-width: 20ch;
		font-size: var(--text-3xl);
		font-weight: 300;
		line-height: 1.12;
		letter-spacing: -0.02em;
		color: var(--essia-ink-light);
	}

	.accent-gold {
		color: var(--essia-gold-soft);
	}

	.community-lead {
		max-width: 58ch;
		font-size: var(--text-base);
		line-height: 1.72;
		color: var(--essia-ink-light-secondary);
	}

	.community-lead strong {
		color: var(--essia-ink-light);
		font-weight: 600;
	}

	.contribute-grid {
		margin-top: 0.75rem;
		width: 100%;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
		text-align: left;
	}

	.contribute-card {
		padding: 1.45rem;
		border-radius: var(--radius-md);
		background: var(--essia-quartz-surface);
		border: 1px solid var(--essia-quartz-border);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.card-tag {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-gold-soft);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.contribute-card p {
		font-size: var(--text-sm);
		line-height: 1.66;
		color: var(--essia-ink-light-secondary);
	}

	.community-actions {
		margin-top: 0.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.85rem;
	}

	.origin-note {
		margin-top: 0.75rem;
		width: 100%;
		padding: 1rem 1.25rem;
		border-radius: var(--radius-md);
		background: rgba(250, 245, 236, 0.03);
		border: 1px solid rgba(243, 196, 118, 0.22);
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		text-align: left;
	}

	.origin-spark {
		color: var(--essia-gold-soft);
		line-height: 1.5;
		flex-shrink: 0;
	}

	.origin-note p {
		font-size: var(--text-sm);
		line-height: 1.62;
		color: var(--essia-ink-light-secondary);
	}

	.origin-note strong {
		color: var(--essia-ink-light);
		font-weight: 600;
	}

	@media (min-width: 44rem) {
		.contribute-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
