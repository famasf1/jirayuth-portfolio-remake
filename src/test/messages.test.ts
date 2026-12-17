import { describe, expect, it } from 'vitest';
import english from '../../messages/en.json';
import thai from '../../messages/th.json';

const en = english as Record<string, string>;
const th = thai as Record<string, string>;

describe('Paraglide message catalogs', () => {
	it('has identical English and Thai message keys', () => {
		expect(Object.keys(th).sort()).toEqual(Object.keys(en).sort());
	});

	it('has non-empty translations for every message', () => {
		for (const [locale, messages] of Object.entries({ en, th })) {
			for (const [key, value] of Object.entries(messages)) {
				expect(value.trim(), `${locale}.${key}`).not.toBe('');
			}
		}
	});
});
