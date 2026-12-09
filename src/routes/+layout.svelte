<script lang="ts">
	import '#lib/styles/tokens.css';
	import '#lib/styles/base.css';
	import favicon from '#lib/assets/favicon.svg';
	import { SITE_META } from '#lib/data/ecosystem.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{SITE_META.title}</title>
	<meta name="description" content={SITE_META.description} />
	<meta property="og:title" content={SITE_META.title} />
	<meta property="og:description" content={SITE_META.description} />
	<meta property="og:type" content="website" />
</svelte:head>

{@render children()}
