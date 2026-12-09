<script lang="ts">
	import type { ProductId } from '#lib/data/ecosystem.js';
	import {
		buildApertureOffsets,
		buildBezierCurve,
		buildChromaHarmony,
		buildMotionEchoes,
		projectCrystalOctahedron
	} from '#lib/data/craft-math.js';

	interface Props {
		productId: ProductId;
	}

	let { productId }: Props = $props();

	type EidosAxis = 'estructura' | 'sistema' | 'prototipado';
	let eidosAxis = $state<EidosAxis>('estructura');
	let bezierTension = $state(62);
	let gaiaAngle = $state(28);
	let aionPhase = $state(58);
	let lumaRefraction = $state(42);
	let chromaGold = $state(44);

	let bezier = $derived(buildBezierCurve(bezierTension));
	let crystal = $derived(projectCrystalOctahedron(gaiaAngle));
	let echoes = $derived(buildMotionEchoes(aionPhase));
	let aperture = $derived(buildApertureOffsets(lumaRefraction));
	let harmony = $derived(buildChromaHarmony(chromaGold));

	const eidosLabels: Record<EidosAxis, string> = {
		estructura: 'Retícula semántica y jerarquía clara',
		sistema: 'Tokens de luz, proporción y tipografía',
		prototipado: 'Estados interactivos en el propio lienzo'
	};
</script>

<div class="sandbox" aria-label="Micro-instrumento conceptual interactivo">
	<div class="sandbox-head">
		<span class="sandbox-tag">Micro-instrumento conceptual</span>
		<span class="sandbox-hint">Interactivo · Sin captura ficticia</span>
	</div>

	<div class="sandbox-stage">
		{#if productId === 'eidos'}
			<svg viewBox="0 0 240 140" class="stage-svg" aria-hidden="true">
				<rect
					x="18"
					y="14"
					width="204"
					height="112"
					rx="10"
					fill="rgba(250,245,236,0.03)"
					stroke="rgba(243,196,118,0.42)"
					stroke-width="1.3"
				/>
				<line x1="18" y1="36" x2="222" y2="36" stroke="rgba(212,191,255,0.22)" stroke-width="1" />
				<circle cx="32" cy="25" r="2.5" fill="#f3c476" />
				<circle cx="42" cy="25" r="2.5" fill="#c9b3ff" opacity="0.65" />
				<circle cx="52" cy="25" r="2.5" fill="#c9b3ff" opacity="0.35" />

				{#if eidosAxis === 'estructura'}
					<rect
						x="30"
						y="48"
						width="112"
						height="64"
						rx="6"
						fill="rgba(243,196,118,0.1)"
						stroke="#f3c476"
						stroke-width="1.6"
					/>
					<rect
						x="152"
						y="48"
						width="58"
						height="28"
						rx="5"
						fill="none"
						stroke="#c9b3ff"
						stroke-width="1.3"
					/>
					<rect
						x="152"
						y="84"
						width="58"
						height="28"
						rx="5"
						fill="none"
						stroke="#c9b3ff"
						stroke-width="1.3"
						stroke-dasharray="4 3"
					/>
				{:else if eidosAxis === 'sistema'}
					<circle
						cx="68"
						cy="80"
						r="24"
						fill="rgba(243,196,118,0.16)"
						stroke="#f3c476"
						stroke-width="1.6"
					/>
					<circle
						cx="104"
						cy="80"
						r="24"
						fill="rgba(155,107,255,0.14)"
						stroke="#c9b3ff"
						stroke-width="1.5"
					/>
					<line
						x1="142"
						y1="62"
						x2="206"
						y2="62"
						stroke="#faf5ec"
						stroke-width="2.4"
						stroke-linecap="round"
					/>
					<line
						x1="142"
						y1="78"
						x2="194"
						y2="78"
						stroke="#c9b3ff"
						stroke-width="1.6"
						stroke-linecap="round"
					/>
					<line
						x1="142"
						y1="94"
						x2="180"
						y2="94"
						stroke="#f3c476"
						stroke-width="1.6"
						stroke-linecap="round"
					/>
				{:else}
					<rect
						x="30"
						y="52"
						width="54"
						height="54"
						rx="8"
						fill="none"
						stroke="#c9b3ff"
						stroke-width="1.4"
					/>
					<path
						d="M 88 79 C 110 79, 118 64, 146 64"
						fill="none"
						stroke="#f3c476"
						stroke-width="1.8"
					/>
					<circle cx="146" cy="64" r="3.5" fill="#fff4da" />
					<rect
						x="152"
						y="48"
						width="58"
						height="62"
						rx="8"
						fill="rgba(243,196,118,0.1)"
						stroke="#f3c476"
						stroke-width="1.6"
					/>
				{/if}
			</svg>
			<div class="axis-controls" role="group" aria-label="Ejes conceptuales de ESSIA Eidos">
				{#each ['estructura', 'sistema', 'prototipado'] as const as axis (axis)}
					<button
						type="button"
						class="axis-btn"
						class:active={eidosAxis === axis}
						aria-pressed={eidosAxis === axis}
						onclick={() => (eidosAxis = axis)}
					>
						{axis}
					</button>
				{/each}
			</div>
			<p class="sandbox-caption">{eidosLabels[eidosAxis]}</p>
		{:else if productId === 'aurea'}
			<svg viewBox="0 0 240 140" class="stage-svg" aria-hidden="true">
				<line
					x1={bezier.start.x}
					y1={bezier.start.y}
					x2={bezier.handleA.x}
					y2={bezier.handleA.y}
					stroke="rgba(201,179,255,0.55)"
					stroke-width="1.2"
					stroke-dasharray="3 3"
				/>
				<line
					x1={bezier.end.x}
					y1={bezier.end.y}
					x2={bezier.handleB.x}
					y2={bezier.handleB.y}
					stroke="rgba(201,179,255,0.55)"
					stroke-width="1.2"
					stroke-dasharray="3 3"
				/>
				<path
					d={bezier.path}
					fill="none"
					stroke="#f3c476"
					stroke-width="2.6"
					stroke-linecap="round"
				/>
				<circle
					cx={bezier.handleA.x}
					cy={bezier.handleA.y}
					r="4"
					fill="#0e091d"
					stroke="#c9b3ff"
					stroke-width="1.8"
				/>
				<circle
					cx={bezier.handleB.x}
					cy={bezier.handleB.y}
					r="4"
					fill="#0e091d"
					stroke="#c9b3ff"
					stroke-width="1.8"
				/>
				<rect x={bezier.start.x - 4} y={bezier.start.y - 4} width="8" height="8" fill="#fff4da" />
				<rect x={bezier.end.x - 4} y={bezier.end.y - 4} width="8" height="8" fill="#fff4da" />
			</svg>
			<label class="slider-row">
				<span>Tensión Bézier</span>
				<input type="range" min="15" max="85" bind:value={bezierTension} />
				<span class="slider-val">{bezierTension}%</span>
			</label>
		{:else if productId === 'gaia'}
			<svg viewBox="0 0 240 140" class="stage-svg" aria-hidden="true">
				<ellipse
					cx="120"
					cy="72"
					rx="72"
					ry="18"
					fill="none"
					stroke="rgba(201,179,255,0.28)"
					stroke-width="1.2"
					stroke-dasharray="4 4"
				/>
				{#each crystal.edges as [fromIdx, toIdx], idx (idx)}
					<line
						x1={crystal.vertices[fromIdx].x}
						y1={crystal.vertices[fromIdx].y}
						x2={crystal.vertices[toIdx].x}
						y2={crystal.vertices[toIdx].y}
						stroke={idx < 4 ? '#f3c476' : '#c9b3ff'}
						stroke-width={idx < 4 ? '1.8' : '1.3'}
						stroke-opacity={idx < 8 ? '0.92' : '0.62'}
					/>
				{/each}
				{#each crystal.vertices as v, idx (idx)}
					<circle cx={v.x} cy={v.y} r={idx === 0 || idx === 5 ? 3.4 : 2.6} fill="#fff4da" />
				{/each}
			</svg>
			<label class="slider-row">
				<span>Rotación axial</span>
				<input type="range" min="0" max="180" bind:value={gaiaAngle} />
				<span class="slider-val">{gaiaAngle}°</span>
			</label>
		{:else if productId === 'aion'}
			<svg viewBox="0 0 240 140" class="stage-svg" aria-hidden="true">
				<path
					d="M 24 70 Q 72 28, 120 70 T 216 70"
					fill="none"
					stroke="rgba(243,196,118,0.55)"
					stroke-width="1.5"
				/>
				{#each echoes as ring, idx (idx)}
					<circle
						cx={ring.cx}
						cy="70"
						r={ring.r}
						fill="none"
						stroke={idx === 2 ? '#f3c476' : '#c9b3ff'}
						stroke-width={idx === 2 ? '2.2' : '1.4'}
						stroke-opacity={ring.opacity}
					/>
				{/each}
				<circle cx={echoes[2].cx} cy="70" r="4" fill="#fff4da" />
			</svg>
			<label class="slider-row">
				<span>Desfase de movimiento</span>
				<input type="range" min="0" max="100" bind:value={aionPhase} />
				<span class="slider-val">{aionPhase}%</span>
			</label>
		{:else if productId === 'luma'}
			<svg viewBox="0 0 240 140" class="stage-svg" aria-hidden="true">
				<circle
					cx={aperture.leftX}
					cy="70"
					r="38"
					fill="rgba(243,196,118,0.12)"
					stroke="#f3c476"
					stroke-width="1.8"
				/>
				<circle
					cx={aperture.rightX}
					cy="70"
					r="38"
					fill="rgba(155,107,255,0.14)"
					stroke="#c9b3ff"
					stroke-width="1.8"
				/>
				<path
					d="M120 58 L123 67 L132 70 L123 73 L120 82 L117 73 L108 70 L117 67 Z"
					fill="#fff4da"
					opacity={aperture.coreOpacity}
				/>
			</svg>
			<label class="slider-row">
				<span>Refracción de luz</span>
				<input type="range" min="0" max="100" bind:value={lumaRefraction} />
				<span class="slider-val">{lumaRefraction}%</span>
			</label>
		{:else}
			<div class="chroma-preview">
				<div class="chroma-bar" role="presentation">
					<div class="chroma-seg chroma-seg--ivory" style={`width: ${harmony.ivory}%`}></div>
					<div class="chroma-seg chroma-seg--gold" style={`width: ${harmony.gold}%`}></div>
					<div class="chroma-seg chroma-seg--iris" style={`width: ${harmony.iris}%`}></div>
				</div>
				<div class="chroma-legend">
					<span>Marfil {harmony.ivory}%</span>
					<span>Oro {harmony.gold}%</span>
					<span>Iris {harmony.iris}%</span>
				</div>
			</div>
			<label class="slider-row">
				<span>Balance Oro / Iris</span>
				<input type="range" min="15" max="70" bind:value={chromaGold} />
				<span class="slider-val">{chromaGold}%</span>
			</label>
		{/if}
	</div>
</div>

<style>
	.sandbox {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding: 1.15rem;
		border-radius: var(--radius-md);
		background: rgba(11, 7, 24, 0.72);
		border: 1px solid rgba(212, 191, 255, 0.16);
	}

	.sandbox-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.sandbox-tag {
		color: var(--essia-gold-soft);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.sandbox-hint {
		color: var(--essia-ink-light-muted);
	}

	.sandbox-stage {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.stage-svg {
		width: 100%;
		height: 8.75rem;
	}

	.axis-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.axis-btn {
		flex: 1 1 auto;
		padding: 0.42rem 0.75rem;
		border-radius: var(--radius-pill);
		border: 1px solid rgba(212, 191, 255, 0.2);
		background: rgba(250, 245, 236, 0.04);
		color: var(--essia-ink-light-secondary);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-transform: capitalize;
		transition:
			background-color var(--duration-fast) ease,
			border-color var(--duration-fast) ease,
			color var(--duration-fast) ease;
	}

	.axis-btn:hover {
		border-color: var(--essia-quartz-border-gold);
		color: var(--essia-ink-light);
	}

	.axis-btn.active {
		background: rgba(243, 196, 118, 0.16);
		border-color: var(--essia-gold-soft);
		color: var(--essia-gold-bright);
	}

	.sandbox-caption {
		font-size: var(--text-xs);
		color: var(--essia-ink-light-secondary);
		text-align: center;
	}

	.slider-row {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 0.75rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-ink-light-secondary);
	}

	.slider-row input[type='range'] {
		width: 100%;
		accent-color: var(--essia-gold-soft);
		cursor: pointer;
	}

	.slider-val {
		min-width: 2.5rem;
		text-align: right;
		color: var(--essia-gold-soft);
	}

	.chroma-preview {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.9rem;
		min-height: 8.75rem;
		padding-inline: 0.25rem;
	}

	.chroma-bar {
		display: flex;
		height: 3.25rem;
		border-radius: var(--radius-sm);
		overflow: hidden;
		border: 1px solid rgba(250, 245, 236, 0.16);
	}

	.chroma-seg {
		transition: width var(--duration-fast) var(--ease-optical);
	}

	.chroma-seg--ivory {
		background: var(--essia-alabaster-100);
	}

	.chroma-seg--gold {
		background: linear-gradient(135deg, #f8d490 0%, #e5a94c 100%);
	}

	.chroma-seg--iris {
		background: linear-gradient(135deg, #b594ff 0%, #7d52e6 100%);
	}

	.chroma-legend {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--essia-ink-light-secondary);
	}
</style>
