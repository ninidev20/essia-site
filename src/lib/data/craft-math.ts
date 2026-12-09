/**
 * Geometría pura para los micro-artefactos interactivos de cada disciplina.
 * Sin dependencias externas ni WebGL: matemática determinista ligera y comprobable.
 */

export interface Point2D {
	readonly x: number;
	readonly y: number;
}

export interface PolyhedronProjection {
	readonly vertices: readonly Point2D[];
	readonly edges: readonly (readonly [number, number])[];
}

export function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

/**
 * Construye una curva Bézier cúbica simétrica para el micro-instrumento de ESSIA Aurea.
 */
export function buildBezierCurve(tensionPercent: number): {
	readonly path: string;
	readonly handleA: Point2D;
	readonly handleB: Point2D;
	readonly start: Point2D;
	readonly end: Point2D;
} {
	const t = clamp(tensionPercent, 10, 90);
	const yOffset = (t / 100) * 86;
	const start: Point2D = { x: 24, y: 108 };
	const end: Point2D = { x: 216, y: 32 };
	const handleA: Point2D = { x: 84, y: Math.round(126 - yOffset) };
	const handleB: Point2D = { x: 156, y: Math.round(14 + yOffset) };

	const path = `M ${start.x} ${start.y} C ${handleA.x} ${handleA.y}, ${handleB.x} ${handleB.y}, ${end.x} ${end.y}`;
	return { path, handleA, handleB, start, end };
}

/**
 * Proyecta un octaedro cristalino 3D rotado alrededor del eje Y con ligera inclinación en X
 * para el micro-instrumento ligero de ESSIA Gaia.
 */
export function projectCrystalOctahedron(angleDeg: number): PolyhedronProjection {
	const radY = (angleDeg * Math.PI) / 180;
	const radX = (22 * Math.PI) / 180;
	const cosY = Math.cos(radY);
	const sinY = Math.sin(radY);
	const cosX = Math.cos(radX);
	const sinX = Math.sin(radX);

	const rawVertices: readonly (readonly [number, number, number])[] = [
		[0, -1.15, 0], // 0: ápice superior
		[1, 0, 0], // 1: ecuador E
		[0, 0, 1], // 2: ecuador S
		[-1, 0, 0], // 3: ecuador O
		[0, 0, -1], // 4: ecuador N
		[0, 1.15, 0] // 5: ápice inferior
	];

	const scale = 42;
	const cx = 120;
	const cy = 70;

	const vertices: Point2D[] = rawVertices.map(([x, y, z]) => {
		const rx = x * cosY - z * sinY;
		const rz = x * sinY + z * cosY;
		const ry = y * cosX - rz * sinX;
		return {
			x: Math.round((cx + rx * scale) * 10) / 10,
			y: Math.round((cy + ry * scale) * 10) / 10
		};
	});

	const edges: readonly (readonly [number, number])[] = [
		[0, 1],
		[0, 2],
		[0, 3],
		[0, 4],
		[5, 1],
		[5, 2],
		[5, 3],
		[5, 4],
		[1, 2],
		[2, 3],
		[3, 4],
		[4, 1]
	];

	return { vertices, edges };
}

/**
 * Calcula anillos escalonados de movimiento para el micro-instrumento de ESSIA Aion.
 */
export function buildMotionEchoes(phasePercent: number): readonly {
	readonly cx: number;
	readonly r: number;
	readonly opacity: number;
}[] {
	const p = clamp(phasePercent, 0, 100);
	const spread = 12 + (p / 100) * 26;
	return [
		{ cx: Math.round(70 - spread * 0.4), r: 17, opacity: 0.28 },
		{ cx: Math.round(98 + spread * 0.15), r: 21, opacity: 0.56 },
		{ cx: Math.round(130 + spread * 0.85), r: 25, opacity: 0.95 }
	];
}

/**
 * Calcula desplazamiento de planos de luz para el micro-instrumento de ESSIA Luma.
 */
export function buildApertureOffsets(refractionPercent: number): {
	readonly leftX: number;
	readonly rightX: number;
	readonly coreOpacity: number;
} {
	const r = clamp(refractionPercent, 0, 100);
	const delta = 8 + (r / 100) * 24;
	return {
		leftX: Math.round(120 - delta),
		rightX: Math.round(120 + delta),
		coreOpacity: Math.round((0.35 + (1 - r / 100) * 0.55) * 100) / 100
	};
}

/**
 * Calcula proporciones armónicas oro/lavanda/marfil para el micro-instrumento de ESSIA Chroma.
 */
export function buildChromaHarmony(goldPercent: number): {
	readonly gold: number;
	readonly iris: number;
	readonly ivory: number;
} {
	const gold = Math.round(clamp(goldPercent, 15, 70));
	const ivory = 18;
	const iris = 100 - gold - ivory;
	return { gold, iris, ivory };
}
