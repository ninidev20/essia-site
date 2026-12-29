import { triggers } from 'cf/config';

export default {
	worker: {
		name: 'essia-site',
		compatibilityDate: '2026-12-09',
		compatibilityFlags: ['nodejs_compat'],
		// El dominio que ya sirve el sitio, escrito aquí para que el despliegue no lo quite.
		domains: ['essia.ninidev20.dev'],
		// La página de ESSIA vive en ninidev20.dev/essia/ y la sirve el repo ninidev20.dev
		// (decisión de Ricardo, 2026-12-28). Este Worker solo atiende el subdominio, que manda allá.
		// No dejar esta lista vacía: sin ninguna ruta, el despliegue conserva las que ya estaban en
		// Cloudflare y este Worker seguiría tapando la página nueva.
		triggers: [triggers.fetch({ pattern: 'essia.ninidev20.dev/*', zone: 'ninidev20.dev' })]
	}
};
