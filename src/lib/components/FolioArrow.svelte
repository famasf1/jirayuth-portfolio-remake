<script lang="ts">
	let { direction = 'forward' }: { direction?: 'forward' | 'down' } = $props();
</script>

<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
	<path
		d={direction === 'down' ? 'M8 2.5v10.75M4 9.25l4 4 4-4' : 'M2.5 8h10.75M9.25 4l4 4-4 4'}
		stroke="currentColor"
		stroke-width="1.25"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>

<style>
	svg {
		flex: none;
		color: var(--folio-mark);
	}
</style>
