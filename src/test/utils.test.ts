import { describe, it, expect } from 'vitest';
import { cn } from '$lib/utils';

describe('cn utility', () => {
	it('merges class names', () => {
		expect(cn('foo', 'bar')).toBe('foo bar');
	});

	it('handles conditional classes', () => {
		const condition = true;
		expect(cn('foo', condition && 'bar')).toBe('foo bar');
	});

	it('handles false conditionals', () => {
		const condition = false;
		expect(cn('foo', condition && 'bar')).toBe('foo');
	});

	it('handles arrays', () => {
		expect(cn(['foo', 'bar'])).toBe('foo bar');
	});

	it('handles objects', () => {
		expect(cn({ foo: true, bar: false })).toBe('foo');
	});
});
