<script lang="ts">
	import { asset } from '$app/paths';
	import type { Screenshot } from '$lib/projects';

	let { artifact, eager = false }: { artifact: Screenshot; eager?: boolean } = $props();
</script>

<figure class="artifact">
	<div class="screenshot-frame">
		<img
			src={asset(artifact.src)}
			alt={artifact.alt}
			width={artifact.width}
			height={artifact.height}
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
		/>
	</div>
	<figcaption>{artifact.caption}</figcaption>
</figure>

<style>
	.artifact {
		min-inline-size: 0;
		margin: 0;
	}

	.screenshot-frame {
		display: grid;
		place-items: center;
		padding: clamp(0.75rem, 2vw, 1.5rem);
		border: 1px solid var(--folio-rule);
		background: var(--folio-panel);
	}

	img {
		inline-size: auto;
		max-inline-size: 100%;
		block-size: auto;
		max-block-size: 34rem;
		object-fit: contain;
	}

	figcaption {
		margin-block-start: 0.55rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
	}
</style>
