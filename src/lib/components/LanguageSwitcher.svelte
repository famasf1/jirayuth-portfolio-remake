<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import { getLocale, locales, setLocale, type Locale } from '$lib/paraglide/runtime.js';

	const labels: Record<Locale, () => string> = {
		en: m.language_english,
		th: m.language_thai
	};
</script>

<div class="language-switcher" role="group" aria-label={m.language_label()}>
	{#each locales as locale (locale)}
		<button
			type="button"
			aria-pressed={getLocale() === locale}
			onclick={() => {
				if (getLocale() !== locale) void setLocale(locale);
			}}
		>
			{labels[locale]()}
		</button>
	{/each}
</div>

<style>
	.language-switcher {
		display: flex;
		gap: 0.2rem;
	}

	button {
		min-inline-size: 2.75rem;
		min-block-size: 2.75rem;
		padding-inline: 0.45rem;
		border-block-end: 2px solid transparent;
		color: var(--muted-foreground);
		font: inherit;
		font-size: 0.875rem;
		cursor: pointer;
	}

	button:hover {
		color: var(--foreground);
	}

	button[aria-pressed='true'] {
		border-block-end-color: var(--folio-mark);
		color: var(--folio-mark);
	}

	button:focus-visible {
		outline: 2px solid var(--folio-mark);
		outline-offset: 2px;
	}

	@media (forced-colors: active) {
		button[aria-pressed='true'] {
			border-block-end-color: Highlight;
		}

		button:focus-visible {
			outline-color: Highlight;
		}
	}
</style>
