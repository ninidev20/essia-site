<script lang="ts">
	import '#lib/styles/tokens.css';
	import '#lib/styles/base.css';
	import { asset } from '$app/paths';
	import { EXTERNAL_LINKS, SITE_META, siteAddresses } from '#lib/data/ecosystem.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const { url } = siteAddresses(__ESSIA_BASE__);
	const canonical = `${url}/`;
	const ogImage = `${url}${SITE_META.ogImage.path}`;

	// Datos estructurados: el sitio y quien lo publica. Todo es contenido fijo del repo.
	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: SITE_META.name,
		alternateName: SITE_META.motto,
		url: canonical,
		description: SITE_META.description,
		inLanguage: 'es',
		publisher: {
			'@type': 'Organization',
			name: 'NiniDev20',
			url: 'https://ninidev20.dev/',
			sameAs: [EXTERNAL_LINKS.githubProfile, EXTERNAL_LINKS.discord]
		}
	}).replaceAll('<', '\\u003c');
</script>

<svelte:head>
	<!-- Archivo propio (no data URI) para que los buscadores puedan mostrar el ícono. -->
	<link rel="icon" href={asset('favicon.svg')} type="image/svg+xml" />
	<link rel="apple-touch-icon" href={asset('apple-touch-icon.png')} />
	<title>{SITE_META.title}</title>
	<meta name="description" content={SITE_META.description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_META.name} />
	<meta property="og:locale" content="es_ES" />
	<meta property="og:title" content={SITE_META.title} />
	<meta property="og:description" content={SITE_META.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content={String(SITE_META.ogImage.width)} />
	<meta property="og:image:height" content={String(SITE_META.ogImage.height)} />
	<meta property="og:image:alt" content={SITE_META.ogImage.alt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={SITE_META.title} />
	<meta name="twitter:description" content={SITE_META.description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={SITE_META.ogImage.alt} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

{@render children()}
