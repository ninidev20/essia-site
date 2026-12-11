import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { EXTERNAL_LINKS, LICENSE_INFO } from '../src/lib/data/ecosystem.ts';

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

void describe('Licencia del sitio (AGPL-3.0-or-later, decisión 2026-12-11)', async () => {
	await it('declara AGPL-3.0-or-later en package.json y en los datos del sitio', () => {
		const pkg = JSON.parse(read('package.json')) as { license?: string };
		assert.equal(pkg.license, 'AGPL-3.0-or-later');
		assert.equal(LICENSE_INFO.spdx, pkg.license);
	});

	await it('incluye el texto de la GNU Affero GPL v3 en LICENSE', () => {
		const text = read('LICENSE');
		assert.match(text, /^GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3, 19 November 2007/);
	});

	await it('enlaza el código fuente, como pide la AGPL para apps en red', () => {
		assert.equal(LICENSE_INFO.sourceUrl, EXTERNAL_LINKS.githubSite);
		assert.match(
			LICENSE_INFO.licenseUrl,
			/^https:\/\/github\.com\/ninidev20\/essia-site\/blob\/main\/LICENSE$/
		);
	});
});

void describe('Gestor de paquetes (Bun para todo, decisión 2026-12-11)', async () => {
	await it('fija Bun en packageManager y no deja lockfile de npm', () => {
		const pkg = JSON.parse(read('package.json')) as { packageManager?: string };
		assert.match(pkg.packageManager ?? '', /^bun@\d+\.\d+\.\d+$/);
		assert.throws(() => read('package-lock.json'));
		assert.ok(read('bun.lock').length > 0);
	});
});
