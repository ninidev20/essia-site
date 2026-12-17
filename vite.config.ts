import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { spawnSync } from 'node:child_process';
import {
	cpSync,
	existsSync,
	mkdtempSync,
	readFileSync,
	renameSync,
	rmSync,
	writeFileSync
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

// El sitio se publica dos veces en el mismo Worker: en la raíz de essia.ninidev20.dev y en
// ninidev20.dev/essia (decisión de Ricardo, 2026-12-16).
const RUTA = '/essia';
const BASE = process.env.ESSIA_BASE ?? '';
if (BASE !== '' && BASE !== RUTA) throw new Error(`ESSIA_BASE inválida: ${BASE}`);

const SALIDA = '.cloudflare/output';
const ASSETS = join(SALIDA, 'v1/workers/default/assets');

/**
 * Al terminar la copia de la raíz, arma la de /essia y la mete en sus archivos.
 * Va dentro de `vite build` (y no en un script aparte) porque Workers Builds y `cf deploy`
 * corren `vite build` directo: así las dos copias salen siempre, se llame como se llame.
 */
function copiaEnRuta(): Plugin {
	return {
		name: 'essia-copia-en-ruta',
		apply: 'build',
		buildApp: {
			// Después del adaptador de SvelteKit, que también corre en 'post' pero va antes en la lista.
			order: 'post',
			handler() {
				if (BASE !== '') return Promise.resolve();
				const aparte = mkdtempSync(join(tmpdir(), 'essia-raiz-'));
				const raiz = join(aparte, 'salida');
				renameSync(SALIDA, raiz);
				try {
					const vite = join(
						dirname(createRequire(import.meta.url).resolve('vite')),
						'../../bin/vite.js'
					);
					const run = spawnSync(process.execPath, [vite, 'build', '--bypass-lock'], {
						env: { ...process.env, ESSIA_BASE: RUTA },
						stdio: 'inherit'
					});
					if (run.status !== 0) throw new Error(`Falló la copia de ESSIA en ${RUTA}`);
					const copia = join(aparte, 'copia');
					cpSync(join(ASSETS, RUTA), copia, { recursive: true });
					const cabeceras = readFileSync(join(ASSETS, '_headers'), 'utf8');
					rmSync(SALIDA, { recursive: true, force: true });
					renameSync(raiz, SALIDA);
					if (existsSync(join(ASSETS, RUTA)))
						throw new Error(`La raíz ya trae ${RUTA}: se pisarían archivos`);
					cpSync(copia, join(ASSETS, RUTA), { recursive: true });
					writeFileSync(
						join(ASSETS, '_headers'),
						`${readFileSync(join(ASSETS, '_headers'), 'utf8')}\n${cabeceras}`
					);
					console.log(`\n✓ ESSIA quedó en la raíz y en ${RUTA}`);
				} finally {
					if (existsSync(raiz)) {
						rmSync(SALIDA, { recursive: true, force: true });
						renameSync(raiz, SALIDA);
					}
					rmSync(aparte, { recursive: true, force: true });
				}
				return Promise.resolve();
			}
		}
	};
}

export default defineConfig({
	define: { __ESSIA_BASE__: JSON.stringify(BASE) },
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapters for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
			paths: { base: BASE }
		}),
		copiaEnRuta()
	]
});
