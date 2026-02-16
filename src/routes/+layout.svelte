<script lang="ts">
	let { data, children } = $props();
</script>

<svelte:head>
	<title>{data.title}</title>
</svelte:head>

<main>
	{@render children()}
</main>
