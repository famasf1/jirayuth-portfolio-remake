<script lang="ts">
	import SelectedWorkLink from '$lib/components/SelectedWorkLink.svelte';
	import { m } from '$lib/paraglide/messages.js';
</script>

<section class="reading-page">
	<h1 class="page-title">{m.about_title()}</h1>
	<p class="page-intro">{m.about_intro()}</p>
	<p>{m.about_stack()}</p>
	<SelectedWorkLink />
</section>
