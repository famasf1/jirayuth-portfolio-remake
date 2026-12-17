import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HERO_CATCHPHRASES } from '$lib/hero-catchphrases';
import { claimExtraHeroPhrase, normalizeHeroPhrase } from '$lib/hero-phrase-deck';

const originals = ['Original phrase for this test.'];

function browser({
	initial = null,
	matches = false
}: { initial?: string | null; matches?: boolean } = {}) {
	let state = initial;
	let tail = Promise.resolve<unknown>(undefined);
	const media = { matches };
	const localStorage = {
		getItem: vi.fn(() => state),
		setItem: vi.fn((_key: string, value: string) => {
			state = value;
		})
	};
	const request = vi.fn(
		(_name: string, options: LockOptions, callback: () => string | undefined) => {
			const reservation = tail.then(() => {
				options.signal?.throwIfAborted();
				return callback();
			});
			tail = reservation.catch(() => undefined);
			return reservation;
		}
	);
	vi.stubGlobal('window', {
		localStorage,
		navigator: { locks: { request } },
		matchMedia: vi.fn(() => media)
	});
	return { localStorage, request, media };
}

beforeEach(() => {
	vi.spyOn(console, 'debug').mockImplementation(() => {});
});

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

it('provides 1,500 different short additions', () => {
	expect(HERO_CATCHPHRASES).toHaveLength(1_500);
	expect(new Set(HERO_CATCHPHRASES.map(normalizeHeroPhrase)).size).toBe(1_500);
	expect(HERO_CATCHPHRASES.every((line) => /^[A-Z].+\.$/.test(line) && line.length <= 135)).toBe(
		true
	);
});

describe('extra hero phrase reservations', () => {
	it('uses all additions once and then stops without starting another deck', async () => {
		const { localStorage } = browser();
		const shown = new Set<string>();
		for (let i = 0; i < HERO_CATCHPHRASES.length; i++) {
			const next = await claimExtraHeroPhrase(originals);
			if (!next) throw new Error(`No phrase reserved at position ${i}`);
			shown.add(next);
		}
		expect(shown).toEqual(new Set(HERO_CATCHPHRASES));
		await expect(claimExtraHeroPhrase(originals)).resolves.toBeUndefined();
		await expect(claimExtraHeroPhrase(originals)).resolves.toBeUndefined();
		expect(localStorage.setItem).toHaveBeenCalledTimes(1_500);
	});

	it('persists unique reservations even when two pages claim before either returns', async () => {
		const firstPage = browser();
		const [first, second] = await Promise.all([
			claimExtraHeroPhrase(originals),
			claimExtraHeroPhrase(originals)
		]);
		expect(first).toBeDefined();
		expect(second).toBeDefined();
		expect(first).not.toBe(second);
		expect(firstPage.request.mock.calls[0][0]).toBe(firstPage.request.mock.calls[1][0]);

		const reloadedPage = browser({ initial: firstPage.localStorage.setItem.mock.lastCall?.[1] });
		const third = await claimExtraHeroPhrase(originals);
		expect(third).toBeDefined();
		expect([first, second]).not.toContain(third);
		expect(reloadedPage.localStorage.setItem).toHaveBeenCalledTimes(1);
	});

	it('skips an addition that matches an original after normalization', async () => {
		const order = HERO_CATCHPHRASES.map((_, i) => i);
		const { localStorage } = browser({ initial: JSON.stringify({ version: 1, order, cursor: 0 }) });
		const alreadyInHero = [`  ${HERO_CATCHPHRASES[0].toUpperCase().replaceAll(' ', '  ')}  `];
		await expect(claimExtraHeroPhrase(alreadyInHero)).resolves.toBe(HERO_CATCHPHRASES[1]);
		expect(JSON.parse(localStorage.setItem.mock.lastCall![1]).cursor).toBe(2);
	});

	it.each([
		'{invalid',
		JSON.stringify({ version: 0, order: [], cursor: 1_500 }),
		JSON.stringify({ version: 1, order: Array(1_500).fill(0), cursor: 1_500 }),
		JSON.stringify({ version: 1, order: HERO_CATCHPHRASES.map((_, i) => i), cursor: -1 })
	])('starts a new deck from invalid or outdated persisted state', async (initial) => {
		const { localStorage } = browser({ initial });
		expect(HERO_CATCHPHRASES).toContain(await claimExtraHeroPhrase(originals));
		expect(JSON.parse(localStorage.setItem.mock.lastCall![1]).cursor).toBe(1);
	});

	it.each(['getItem', 'setItem'] as const)(
		'does not show an unrecorded phrase if localStorage.%s fails',
		async (method) => {
			const { localStorage } = browser();
			localStorage[method].mockImplementationOnce(() => {
				throw new Error('Storage disabled');
			});
			await expect(claimExtraHeroPhrase(originals)).resolves.toBeUndefined();
			expect(console.debug).toHaveBeenCalledWith(
				`[hero-phrases] storage_${method === 'getItem' ? 'read' : 'write'}_failed`
			);
		}
	);

	it('does not read storage or claim anything on the server or without the originals', async () => {
		vi.stubGlobal('window', undefined);
		await expect(claimExtraHeroPhrase(originals)).resolves.toBeUndefined();
		const { localStorage, request } = browser();
		await expect(claimExtraHeroPhrase([])).resolves.toBeUndefined();
		expect(localStorage.getItem).not.toHaveBeenCalled();
		expect(request).not.toHaveBeenCalled();
	});

	it('leaves the heading alone without shared locking', async () => {
		vi.stubGlobal('window', { navigator: {} });
		await expect(claimExtraHeroPhrase(originals)).resolves.toBeUndefined();
		expect(console.debug).toHaveBeenCalledWith('[hero-phrases] web_locks_unavailable');
	});

	it('does not consume a phrase during reduced motion or after cancellation', async () => {
		const { request, localStorage, media } = browser({ matches: true });
		await expect(claimExtraHeroPhrase(originals)).resolves.toBeUndefined();
		expect(request).not.toHaveBeenCalled();
		media.matches = false;

		const cancelled = new AbortController();
		request.mockImplementationOnce(async (_name, options, callback) => {
			cancelled.abort();
			options.signal?.throwIfAborted();
			return callback();
		});
		await expect(claimExtraHeroPhrase(originals, cancelled.signal)).resolves.toBeUndefined();
		expect(localStorage.getItem).not.toHaveBeenCalled();
		expect(localStorage.setItem).not.toHaveBeenCalled();
	});
});
