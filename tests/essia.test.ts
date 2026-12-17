import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
	buildApertureOffsets,
	buildBezierCurve,
	buildChromaHarmony,
	buildMotionEchoes,
	clamp,
	projectCrystalOctahedron
} from '../src/lib/data/craft-math.ts';
import {
	ESSIA_PRODUCTS,
	NAV_ITEMS,
	OPEN_SOURCE_PRINCIPLES,
	PHILOSOPHY_PILLARS,
	SITE_META,
	getProductById,
	liveUrlFor,
	siteAddresses
} from '../src/lib/data/ecosystem.ts';

void describe('ESSIA ecosystem data invariants', async () => {
	await it('declares exactly the six official ESSIA products in order', () => {
		assert.equal(ESSIA_PRODUCTS.length, 6);
		assert.deepEqual(
			ESSIA_PRODUCTS.map((product) => product.name),
			['ESSIA Eidos', 'ESSIA Aurea', 'ESSIA Gaia', 'ESSIA Aion', 'ESSIA Luma', 'ESSIA Chroma']
		);
	});

	await it('honestly marks only ESSIA Eidos as active-development and the rest as horizon', () => {
		const active = ESSIA_PRODUCTS.filter((p) => p.status === 'active-development');
		const horizon = ESSIA_PRODUCTS.filter((p) => p.status === 'horizon');

		assert.equal(active.length, 1);
		assert.equal(active[0].id, 'eidos');
		assert.equal(horizon.length, 5);
		assert.ok(
			ESSIA_PRODUCTS.every((p) => p.honestyNote.length > 20),
			'Every product must include an explicit honesty note'
		);
	});

	await it('resolves products by id and preserves core site metadata', () => {
		assert.equal(getProductById('chroma').name, 'ESSIA Chroma');
		assert.equal(SITE_META.motto, 'La esencia de crear');
		assert.equal(NAV_ITEMS.length, 4);
		assert.equal(PHILOSOPHY_PILLARS.length, 3);
		assert.equal(OPEN_SOURCE_PRINCIPLES.length, 3);
	});
});

void describe('Interactive discipline craft math', async () => {
	await it('clamps numeric values cleanly', () => {
		assert.equal(clamp(-10, 0, 100), 0);
		assert.equal(clamp(42, 0, 100), 42);
		assert.equal(clamp(150, 0, 100), 100);
	});

	await it('generates valid SVG cubic Bézier curve coordinates for Aurea', () => {
		const curve = buildBezierCurve(50);
		assert.ok(curve.path.startsWith('M 24 108 C '));
		assert.ok(curve.handleA.y >= 40 && curve.handleA.y <= 120);
		assert.ok(curve.handleB.y >= 20 && curve.handleB.y <= 100);
	});

	await it('projects 6 vertices and 12 edges for Gaia 3D octahedron', () => {
		const projection = projectCrystalOctahedron(45);
		assert.equal(projection.vertices.length, 6);
		assert.equal(projection.edges.length, 12);
		for (const v of projection.vertices) {
			assert.ok(Number.isFinite(v.x) && Number.isFinite(v.y));
		}
	});

	await it('computes ordered motion echoes, aperture refraction, and chroma totals', () => {
		const echoes = buildMotionEchoes(60);
		assert.equal(echoes.length, 3);
		assert.ok(echoes[0].cx < echoes[1].cx && echoes[1].cx < echoes[2].cx);

		const aperture = buildApertureOffsets(50);
		assert.ok(aperture.leftX < aperture.rightX);
		assert.ok(aperture.coreOpacity > 0 && aperture.coreOpacity <= 1);

		const harmony = buildChromaHarmony(45);
		assert.equal(harmony.gold + harmony.iris + harmony.ivory, 100);
	});
});

void describe('SEO y vista previa al compartir', async () => {
	await it('usa una dirección canónica absoluta en https', () => {
		assert.match(SITE_META.url, /^https:\/\/[^/]+$/);
	});

	await it('declara una imagen de vista previa de 1200×630 que existe en static', async () => {
		const { existsSync } = await import('node:fs');
		assert.equal(SITE_META.ogImage.width, 1200);
		assert.equal(SITE_META.ogImage.height, 630);
		assert.ok(existsSync(new URL(`../static${SITE_META.ogImage.path}`, import.meta.url)));
		assert.ok(SITE_META.ogImage.alt.length > 20);
	});
});

void describe('Eidos en línea', async () => {
	await it('solo ESSIA Eidos tiene dirección en línea, y es la suya', () => {
		const enLinea = ESSIA_PRODUCTS.filter((p) => p.liveUrl);
		assert.deepEqual(
			enLinea.map((p) => [p.id, p.liveUrl]),
			[['eidos', 'https://eidos.essia.ninidev20.dev']]
		);
	});
});

void describe('ESSIA en su subdominio y en ninidev20.dev/essia', async () => {
	await it('la copia de la raíz conserva sus direcciones de siempre', () => {
		const { url, eidosApp } = siteAddresses('');
		assert.equal(url, 'https://essia.ninidev20.dev');
		assert.equal(eidosApp, 'https://eidos.essia.ninidev20.dev');
	});

	await it('en la casa de NiniDev20 apunta a ninidev20.dev/essia y a /eidos', () => {
		const { url, eidosApp } = siteAddresses('/essia');
		assert.equal(url, 'https://ninidev20.dev/essia');
		assert.equal(eidosApp, 'https://ninidev20.dev/eidos/');
		assert.equal(liveUrlFor(getProductById('eidos'), '/essia'), 'https://ninidev20.dev/eidos/');
		assert.equal(liveUrlFor(getProductById('eidos'), ''), 'https://eidos.essia.ninidev20.dev');
	});
});
