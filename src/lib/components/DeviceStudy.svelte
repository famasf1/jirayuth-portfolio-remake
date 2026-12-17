<script lang="ts">
	import { asset } from '$app/paths';

	let { eager = false }: { eager?: boolean } = $props();
</script>

<img
	src={asset('/art/device-section.svg')}
	width="920"
	height="600"
	alt=""
	loading={eager ? 'eager' : 'lazy'}
	decoding="async"
/>

<style>
	img {
		display: block;
		inline-size: 100%;
		block-size: 100%;
		object-fit: cover;
	}
</style>
