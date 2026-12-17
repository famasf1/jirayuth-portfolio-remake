<script lang="ts">
	import { resolve } from '$app/paths';
	import DeviceStudy from '$lib/components/DeviceStudy.svelte';
	import FolioArrow from '$lib/components/FolioArrow.svelte';
	import SelectedWorkLink from '$lib/components/SelectedWorkLink.svelte';
	import { m } from '$lib/paraglide/messages.js';
	import { getProjectContent } from '$lib/project-content';
	import { projects } from '$lib/projects';

	const featured = projects.filter((project) => project.placement === 'featured');
</script>

<section class="introduction">
	<div class="reading-page">
		<h1 class="page-title">{m.home_title()}</h1>
		<p class="page-intro">{m.home_intro()}</p>
		<div class="page-actions">
			<SelectedWorkLink />
			<a class="text-link" href={resolve('/contact')}>{m.contact_link()}</a>
		</div>
	</div>
	<div class="intro-study">
		<DeviceStudy eager />
	</div>
</section>

<section class="work-preview" aria-labelledby="featured-heading">
	<h2 id="featured-heading" class="group-title">{m.home_featured_heading()}</h2>
	<div class="preview-links">
		{#each featured as project (project.slug)}
			{@const content = getProjectContent(project.slug)}
			<a class="index-link" href="{resolve('/projects')}#{project.anchor}">
				<span>
					<span class="index-name">{content.title}</span>
					<span class="preview-discipline">{content.discipline}</span>
				</span>
				<FolioArrow />
			</a>
		{/each}
	</div>
</section>

<style>
	.introduction {
		display: grid;
		align-items: center;
		gap: 0.85rem var(--folio-gap);
	}

	.intro-study {
		aspect-ratio: 1.83;
		min-inline-size: 0;
		overflow: hidden;
	}

	.work-preview {
		display: grid;
		gap: 1rem var(--folio-gap);
		margin-block-start: clamp(1.75rem, 5vw, 4rem);
		padding-block-start: 1.15rem;
		border-block-start: 1px solid var(--folio-rule);
	}

	.preview-links .index-link:first-child {
		border-block-start: 0;
	}

	.preview-discipline {
		display: block;
		margin-block-start: 0.2rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
	}

	@media (min-width: 48rem) {
		.introduction,
		.work-preview {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
		}

		.intro-study {
			aspect-ratio: 1.35;
		}

		.preview-links .index-link:first-child {
			padding-block-start: 0;
		}
	}
</style>
