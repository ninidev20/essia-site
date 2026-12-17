import { triggers } from 'cf/config';

export default {
	worker: {
		name: 'essia-site',
		compatibilityDate: '2026-12-09',
		compatibilityFlags: ['nodejs_compat'],
		// El dominio que ya sirve el sitio, escrito aquí para que el despliegue no lo quite.
		domains: ['essia.ninidev20.dev'],
		// ESSIA también se abre en ninidev20.dev/essia (decisión de Ricardo, 2026-12-16).
		// Estas rutas mandan solo /essia a este Worker; el resto de ninidev20.dev sigue en
		// el Worker del sitio, porque una ruta gana a un Custom Domain en el mismo nombre.
		triggers: [
			triggers.fetch({ pattern: 'ninidev20.dev/essia', zone: 'ninidev20.dev' }),
			triggers.fetch({ pattern: 'ninidev20.dev/essia/*', zone: 'ninidev20.dev' })
		]
	}
};
