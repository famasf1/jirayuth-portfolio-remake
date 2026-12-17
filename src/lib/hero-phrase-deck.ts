const storageKey = 'jirayuth.hero.extra-phrases';
// Bump after changing the order or membership of the bank.
const version = 1;

type Deck = { version: number; order: number[]; cursor: number };

function debug(reason: string): void {
	if (import.meta.env.DEV) console.debug(`[hero-phrases] ${reason}`);
}

export function normalizeHeroPhrase(phrase: string): string {
	return phrase
		.normalize('NFKC')
		.replace(/[\u2018\u2019]/g, "'")
		.trim()
		.replace(/\s+/g, ' ')
		.toLowerCase();
}

function shuffle(length: number): number[] {
	const order = Array.from({ length }, (_, i) => i);
	for (let i = order.length - 1; i > 0; i--) {
		const other = Math.floor(Math.random() * (i + 1));
		[order[i], order[other]] = [order[other], order[i]];
	}
	return order;
}

function parseDeck(raw: string | null, length: number): Deck {
	if (raw !== null) {
		try {
			const value: unknown = JSON.parse(raw);
			if (value && typeof value === 'object') {
				const { version: savedVersion, cursor, order } = value as Partial<Deck>;
				if (
					savedVersion === version &&
					typeof cursor === 'number' &&
					Number.isInteger(cursor) &&
					cursor >= 0 &&
					cursor <= length &&
					Array.isArray(order) &&
					order.length === length &&
					order.every((i) => Number.isInteger(i) && i >= 0 && i < length) &&
					new Set(order).size === length
				) {
					return { version, order, cursor };
				}
			}
		} catch {
			// Invalid JSON starts a fresh versioned deck, just like an invalid shape.
		}
		debug('persisted_deck_invalid_or_outdated_reset');
	}
	return { version, order: shuffle(length), cursor: 0 };
}

function reserve(phrases: readonly string[], originals: ReadonlySet<string>): string | undefined {
	let storage: Storage;
	let saved: string | null;
	try {
		storage = window.localStorage;
		saved = storage.getItem(storageKey);
	} catch {
		debug('storage_read_failed');
		return;
	}

	const deck = parseDeck(saved, phrases.length);
	const previous = deck.cursor;
	let next: string | undefined;
	while (deck.cursor < deck.order.length) {
		const phrase = phrases[deck.order[deck.cursor++]];
		if (!originals.has(normalizeHeroPhrase(phrase))) {
			next = phrase;
			break;
		}
	}
	if (deck.cursor !== previous) {
		try {
			storage.setItem(storageKey, JSON.stringify(deck));
		} catch {
			debug('storage_write_failed');
			return;
		}
	}
	if (next === undefined) debug('deck_exhausted');
	return next;
}

/**
 * Call from the recovered home hero when it is about to start an extra phrase.
 * Undefined means leave the static heading in place. Abort on unmount.
 */
export async function claimExtraHeroPhrase(
	originalPhrases: readonly string[],
	signal?: AbortSignal
): Promise<string | undefined> {
	if (typeof window === 'undefined') {
		debug('browser_required');
		return;
	}
	if (originalPhrases.length === 0) {
		debug('original_phrases_required');
		return;
	}

	const locks = window.navigator.locks;
	if (!locks) {
		debug('web_locks_unavailable');
		return;
	}

	const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const canPlay = () => {
		if (signal?.aborted) {
			debug('claim_cancelled');
			return false;
		}
		if (motion.matches) {
			debug('reduced_motion');
			return false;
		}
		return true;
	};
	if (!canPlay()) return;

	let phrases: readonly string[];
	try {
		({ HERO_CATCHPHRASES: phrases } = await import('./hero-catchphrases'));
	} catch {
		debug('phrase_bank_load_failed');
		return;
	}

	const originals = new Set(originalPhrases.map(normalizeHeroPhrase));
	try {
		return await locks.request(storageKey, { signal }, () =>
			canPlay() ? reserve(phrases, originals) : undefined
		);
	} catch {
		debug(signal?.aborted ? 'claim_cancelled' : 'lock_request_failed');
		return;
	}
}
