<script lang="ts">
	import type { ProductId } from '#lib/data/ecosystem.js';

	interface Props {
		id: ProductId;
		active?: boolean;
		size?: number;
	}

	let { id, active = false, size = 48 }: Props = $props();

	let primary = $derived(active ? '#f3c476' : '#d2beff');
	let secondary = $derived(active ? '#b794ff' : '#8d6de0');
</script>

<svg
	class="glyph"
	width={size}
	height={size}
	viewBox="0 0 120 120"
	aria-hidden="true"
	xmlns="http://www.w3.org/2000/svg"
>
	{#if id === 'eidos'}
		<rect
			x="16"
			y="22"
			width="88"
			height="76"
			rx="8"
			fill="none"
			stroke={secondary}
			stroke-width="1.6"
			stroke-dasharray="4 3"
		/>
		<line x1="16" y1="40" x2="104" y2="40" stroke={secondary} stroke-width="1.4" opacity="0.7" />
		<rect
			x="26"
			y="50"
			width="38"
			height="38"
			rx="4"
			fill="none"
			stroke={primary}
			stroke-width="2.1"
		/>
		<rect
			x="70"
			y="50"
			width="24"
			height="16"
			rx="3"
			fill="none"
			stroke={secondary}
			stroke-width="1.6"
		/>
		<rect
			x="70"
			y="72"
			width="24"
			height="16"
			rx="3"
			fill="none"
			stroke={secondary}
			stroke-width="1.6"
		/>
		<path d="M45 62 L47 67 L52 69 L47 71 L45 76 L43 71 L38 69 L43 67 Z" fill={primary} />
	{:else if id === 'aurea'}
		<line
			x1="22"
			y1="88"
			x2="46"
			y2="30"
			stroke={secondary}
			stroke-width="1.3"
			stroke-dasharray="3 3"
		/>
		<line
			x1="98"
			y1="34"
			x2="74"
			y2="90"
			stroke={secondary}
			stroke-width="1.3"
			stroke-dasharray="3 3"
		/>
		<path d="M 22 88 C 46 30, 74 90, 98 34" fill="none" stroke={primary} stroke-width="2.4" />
		<circle cx="46" cy="30" r="3.6" fill="none" stroke={secondary} stroke-width="1.7" />
		<circle cx="74" cy="90" r="3.6" fill="none" stroke={secondary} stroke-width="1.7" />
		<rect x="19" y="85" width="6" height="6" fill={primary} />
		<rect x="95" y="31" width="6" height="6" fill={primary} />
	{:else if id === 'gaia'}
		<ellipse
			cx="60"
			cy="64"
			rx="44"
			ry="15"
			fill="none"
			stroke={secondary}
			stroke-width="1.3"
			stroke-dasharray="3 3"
		/>
		<polygon
			points="60,18 96,42 96,82 60,104 24,82 24,42"
			fill="none"
			stroke={primary}
			stroke-width="2"
		/>
		<line x1="60" y1="18" x2="60" y2="62" stroke={primary} stroke-width="1.4" opacity="0.85" />
		<line x1="96" y1="42" x2="60" y2="62" stroke={secondary} stroke-width="1.4" />
		<line x1="24" y1="42" x2="60" y2="62" stroke={secondary} stroke-width="1.4" />
		<line x1="60" y1="62" x2="60" y2="104" stroke={secondary} stroke-width="1.4" />
		<circle cx="60" cy="62" r="3.5" fill={primary} />
	{:else if id === 'aion'}
		<circle
			cx="34"
			cy="60"
			r="15"
			fill="none"
			stroke={secondary}
			stroke-width="1.3"
			opacity="0.38"
		/>
		<circle
			cx="54"
			cy="60"
			r="18"
			fill="none"
			stroke={secondary}
			stroke-width="1.5"
			opacity="0.65"
		/>
		<circle cx="76" cy="60" r="22" fill="none" stroke={primary} stroke-width="2.2" />
		<path d="M 16 60 Q 44 32, 60 60 T 104 60" fill="none" stroke={primary} stroke-width="1.6" />
		<circle cx="76" cy="60" r="3.8" fill={primary} />
	{:else if id === 'luma'}
		<circle cx="49" cy="56" r="26" fill="none" stroke={primary} stroke-width="2" />
		<circle cx="71" cy="56" r="26" fill="none" stroke={secondary} stroke-width="1.8" />
		<circle
			cx="60"
			cy="74"
			r="24"
			fill="none"
			stroke={secondary}
			stroke-width="1.4"
			stroke-dasharray="4 3"
		/>
		<path d="M60 49 L62 54 L67 56 L62 58 L60 63 L58 58 L53 56 L58 54 Z" fill={primary} />
	{:else}
		<polygon points="60,24 94,86 26,86" fill="none" stroke={primary} stroke-width="2.1" />
		<line x1="14" y1="62" x2="43" y2="55" stroke={primary} stroke-width="1.8" />
		<line x1="75" y1="52" x2="106" y2="42" stroke={primary} stroke-width="1.8" />
		<line x1="78" y1="58" x2="106" y2="58" stroke={secondary} stroke-width="1.8" />
		<line x1="81" y1="64" x2="106" y2="74" stroke={secondary} stroke-width="1.4" />
		<circle cx="60" cy="68" r="4" fill={primary} />
	{/if}
</svg>

<style>
	.glyph {
		flex-shrink: 0;
	}
</style>
