<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import { publicContact } from '$lib/profile';
</script>

<section class="reading-page">
	<h1 class="page-title">{m.contact_title()}</h1>
	{#if publicContact}
		<a class="text-link" href={publicContact.href} rel="external">{publicContact.label}</a>
	{:else}
		<p class="page-intro">{m.contact_unavailable()}</p>
	{/if}
</section>
