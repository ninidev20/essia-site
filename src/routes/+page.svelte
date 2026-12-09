<script lang="ts">
	import CommunitySection from '#lib/components/CommunitySection.svelte';
	import EcosystemSection from '#lib/components/EcosystemSection.svelte';
	import HeroSection from '#lib/components/HeroSection.svelte';
	import PhilosophySection from '#lib/components/PhilosophySection.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
</script>

<a href="#contenido-principal" class="skip-link">Saltar al contenido principal</a>

<SiteHeader />

<main id="contenido-principal">
	<HeroSection />
	<EcosystemSection />
	<PhilosophySection />
	<CommunitySection />
</main>

<SiteFooter />
