import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// El sitio se publica dos veces en el mismo Worker: en la raíz de essia.ninidev20.dev y en
// ninidev20.dev/essia (decisión de Ricardo, 2026-12-16). scripts/build.ts arma las dos.
const BASE = process.env.ESSIA_BASE ?? '';
if (BASE !== '' && BASE !== '/essia') throw new Error(`ESSIA_BASE inválida: ${BASE}`);

export default defineConfig({
	define: { __ESSIA_BASE__: JSON.stringify(BASE) },
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
			paths: { base: BASE }
		})
	]
});
