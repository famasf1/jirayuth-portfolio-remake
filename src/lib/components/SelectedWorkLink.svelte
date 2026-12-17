<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '$lib/paraglide/messages.js';
	import FolioArrow from './FolioArrow.svelte';
</script>

<a class="text-link lead-link" href={resolve('/projects')}>
	{m.selected_work()}
	<FolioArrow />
</a>
