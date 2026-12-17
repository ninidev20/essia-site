export type ProductId = 'eidos' | 'aurea' | 'gaia' | 'aion' | 'luma' | 'chroma';

export type DevelopmentStatus = 'active-development' | 'horizon';

export interface EssiaProduct {
	readonly id: ProductId;
	readonly index: string;
	readonly name: string;
	readonly shortName: string;
	readonly etymology: string;
	readonly discipline: string;
	readonly status: DevelopmentStatus;
	readonly statusLabel: string;
	readonly statusShort: string;
	readonly summary: string;
	readonly honestyNote: string;
	readonly craftPrompt: string;
	/** Dirección donde ya se puede usar, si está en línea. */
	readonly liveUrl?: string;
}

export interface PhilosophyPillar {
	readonly index: string;
	readonly title: string;
	readonly description: string;
}

export interface OpenSourcePrinciple {
	readonly code: string;
	readonly title: string;
	readonly description: string;
}

export interface NavItem {
	readonly id: string;
	readonly label: string;
}

export const SITE_META = {
	name: 'ESSIA',
	motto: 'La esencia de crear',
	title: 'ESSIA — La esencia de crear · Familia de herramientas creativas open source',
	description:
		'ESSIA es una familia de herramientas creativas open source centrada en la identidad, la libertad y la capacidad humana de crear. Comenzando hoy con ESSIA Eidos.',
	/** Dirección pública canónica: las URL de SEO y de vista previa deben ser absolutas. */
	url: 'https://essia.ninidev20.dev',
	ogImage: {
		path: '/og.png',
		width: 1200,
		height: 630,
		alt: 'Emblema de ESSIA junto al lema «La esencia de crear»: familia de herramientas creativas abiertas, hechas en público.'
	}
} as const;

export const EXTERNAL_LINKS = {
	githubSite: 'https://github.com/ninidev20/essia-site',
	githubEidos: 'https://github.com/ninidev20/essia-eidos',
	eidosApp: 'https://eidos.essia.ninidev20.dev',
	githubProfile: 'https://github.com/ninidev20',
	discord: 'https://discord.gg/rSGZqsykDk'
} as const;

/** Licencia del código del sitio: AGPL-3.0-or-later (decisión de Ricardo, 2026-12-11). */
export const LICENSE_INFO = {
	spdx: 'AGPL-3.0-or-later',
	label: 'AGPL-3.0 o posterior',
	sourceUrl: EXTERNAL_LINKS.githubSite,
	licenseUrl: `${EXTERNAL_LINKS.githubSite}/blob/main/LICENSE`
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
	{ id: 'ecosistema', label: 'Ecosistema' },
	{ id: 'filosofia', label: 'Filosofía' },
	{ id: 'open-source', label: 'Open Source' },
	{ id: 'comunidad', label: 'Comunidad' }
] as const;

export const ESSIA_PRODUCTS: readonly EssiaProduct[] = [
	{
		id: 'eidos',
		index: '01',
		name: 'ESSIA Eidos',
		shortName: 'Eidos',
		etymology: 'εἶδος · Forma, arquetipo y estructura visual',
		discipline: 'Edición visual y prototipado de páginas web',
		status: 'active-development',
		statusLabel: 'Primer instrumento · v0 en línea, en desarrollo activo',
		statusShort: 'v0 en línea',
		summary:
			'El primer cimiento de la familia ESSIA. Un espacio dedicado a diseñar y prototipar páginas web con claridad visual y respeto por la estructura del medio.',
		honestyNote:
			'Ya puedes usar su v0 en tu navegador, sin cuenta: diseñas tu página, la editas en vivo con otra persona compartiendo un link y te llevas el código en HTML o Svelte. Sigue en desarrollo activo: todavía no es una herramienta terminada.',
		craftPrompt: 'Explora los tres ejes conceptuales de Eidos',
		liveUrl: 'https://eidos.essia.ninidev20.dev'
	},
	{
		id: 'aurea',
		index: '02',
		name: 'ESSIA Aurea',
		shortName: 'Aurea',
		etymology: 'Proporción áurea · Trazo puro y geometría',
		discipline: 'Ilustración vectorial',
		status: 'horizon',
		statusLabel: 'Visión de la familia · En horizonte',
		statusShort: 'En horizonte',
		summary:
			'Instrumento contemplado para la expresión vectorial precisa: curvas limpias, geometría expresiva e ilustración libre.',
		honestyNote:
			'Forma parte de la arquitectura futura de ESSIA; su desarrollo aún no ha comenzado.',
		craftPrompt: 'Modula la tensión de una curva Bézier'
	},
	{
		id: 'gaia',
		index: '03',
		name: 'ESSIA Gaia',
		shortName: 'Gaia',
		etymology: 'Γαῖα · Materia, volumen y espacio',
		discipline: 'Modelado y creación 3D',
		status: 'horizon',
		statusLabel: 'Visión de la familia · En horizonte',
		statusShort: 'En horizonte',
		summary:
			'Instrumento contemplado para dar forma al volumen, esculpir objetos y construir espacios tridimensionales de forma abierta.',
		honestyNote:
			'Forma parte de la arquitectura futura de ESSIA; su desarrollo aún no ha comenzado.',
		craftPrompt: 'Gira el volumen cristalino sobre su eje'
	},
	{
		id: 'aion',
		index: '04',
		name: 'ESSIA Aion',
		shortName: 'Aion',
		etymology: 'Αἰών · Tiempo vital y movimiento continuo',
		discipline: 'Animación y movimiento',
		status: 'horizon',
		statusLabel: 'Visión de la familia · En horizonte',
		statusShort: 'En horizonte',
		summary:
			'Instrumento contemplado para coreografiar ritmo, transiciones y narrativa visual a través del movimiento.',
		honestyNote:
			'Forma parte de la arquitectura futura de ESSIA; su desarrollo aún no ha comenzado.',
		craftPrompt: 'Ajusta el desfase armónico de la secuencia'
	},
	{
		id: 'luma',
		index: '05',
		name: 'ESSIA Luma',
		shortName: 'Luma',
		etymology: 'Lumen · Luz, exposición y composición',
		discipline: 'Edición y composición de imágenes',
		status: 'horizon',
		statusLabel: 'Visión de la familia · En horizonte',
		statusShort: 'En horizonte',
		summary:
			'Instrumento contemplado para trabajar luz, tono, capas y composición visual sobre imagen digital.',
		honestyNote:
			'Forma parte de la arquitectura futura de ESSIA; su desarrollo aún no ha comenzado.',
		craftPrompt: 'Desplaza la refracción entre planos de luz'
	},
	{
		id: 'chroma',
		index: '06',
		name: 'ESSIA Chroma',
		shortName: 'Chroma',
		etymology: 'Χρῶμα · Pigmento, carácter y armonía',
		discipline: 'Color, tipografía y sistemas de diseño',
		status: 'horizon',
		statusLabel: 'Visión de la familia · En horizonte',
		statusShort: 'En horizonte',
		summary:
			'Instrumento contemplado para articular paletas, escalas tipográficas y lenguajes visuales coherentes.',
		honestyNote:
			'Forma parte de la arquitectura futura de ESSIA; su desarrollo aún no ha comenzado.',
		craftPrompt: 'Equilibra la proporción entre oro cálido e iris'
	}
] as const;

export const PHILOSOPHY_PILLARS: readonly PhilosophyPillar[] = [
	{
		index: '01',
		title: 'Autoría humana en el centro',
		description:
			'Crear no consiste en delegar el criterio a una caja negra. Diseñamos instrumentos que responden al pulso, la mirada y la intención de quien imagina.'
	},
	{
		index: '02',
		title: 'Herramientas profesionales accesibles',
		description:
			'El oficio creativo no debería depender de licencias cerradas ni suscripciones inaccesibles. Buscamos rigor profesional abierto a cualquier persona.'
	},
	{
		index: '03',
		title: 'Una familia, no piezas aisladas',
		description:
			'Forma, vector, volumen, movimiento, imagen y color comparten raíz. ESSIA está pensada para crecer con coherencia durante años, paso a paso.'
	}
] as const;

export const OPEN_SOURCE_PRINCIPLES: readonly OpenSourcePrinciple[] = [
	{
		code: 'LIBERTAD',
		title: 'Código auditable y propio',
		description:
			'Cualquiera puede estudiar cómo funciona cada instrumento, adaptarlo a su flujo de trabajo y confiar en que sus creaciones nunca quedarán atrapadas.'
	},
	{
		code: 'COLABORACIÓN',
		title: 'Construcción en público',
		description:
			'El diseño, la arquitectura y la evolución de la familia se comparten con transparencia: se muestra lo que ya existe y lo que todavía es horizonte.'
	},
	{
		code: 'OFICIO',
		title: 'Tecnología al servicio de las personas',
		description:
			'Priorizamos ligereza, legibilidad, accesibilidad y estándares abiertos frente a tendencias pasajeras o artificios visuales vacíos.'
	}
] as const;

export function getProductById(id: ProductId): EssiaProduct {
	const found = ESSIA_PRODUCTS.find((product) => product.id === id);
	return found ?? ESSIA_PRODUCTS[0];
}

/** La casa de NiniDev20, donde ESSIA vive como sección. */
export const HOME_URL = 'https://ninidev20.dev';

/**
 * Las direcciones públicas de cada copia del sitio: la raíz de essia.ninidev20.dev
 * (base '') o ninidev20.dev/essia (base '/essia'). En la casa, Eidos se abre en
 * ninidev20.dev/eidos.
 */
export function siteAddresses(base: string) {
	if (!base) return { url: SITE_META.url, eidosApp: EXTERNAL_LINKS.eidosApp };
	return { url: `${HOME_URL}${base}`, eidosApp: `${HOME_URL}/eidos/` };
}

/** El enlace «en línea» de un producto en esta copia del sitio. */
export function liveUrlFor(product: { readonly liveUrl?: string }, base: string) {
	if (product.liveUrl === EXTERNAL_LINKS.eidosApp) return siteAddresses(base).eidosApp;
	return product.liveUrl;
}
