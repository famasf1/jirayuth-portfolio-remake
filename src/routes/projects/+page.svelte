<script lang="ts">
	import FolioArrow from '$lib/components/FolioArrow.svelte';
	import ProjectArtifact from '$lib/components/ProjectArtifact.svelte';
	import ProjectCaseStudy from '$lib/components/ProjectCaseStudy.svelte';
	import { m } from '$lib/paraglide/messages.js';
	import { getProjectContent } from '$lib/project-content';
	import { projects } from '$lib/projects';

	const featured = projects.filter((project) => project.placement === 'featured');
	const more = projects.filter((project) => project.placement === 'secondary');
</script>

<header class="work-heading">
	<div>
		<h1 class="page-title">{m.projects_title()}</h1>
		<p class="work-intro">{m.projects_intro()}</p>
	</div>
	<nav class="work-index" aria-label={m.work_index()}>
		<a class="index-link" href="#mobile-apps">
			<span class="index-name">{m.index_mobile()}</span>
			<FolioArrow direction="down" />
		</a>
		<a class="index-link" href="#vendor-portal">
			<span class="index-name">{m.index_vendor()}</span>
			<FolioArrow direction="down" />
		</a>
		<a class="index-link" href="#backend-systems">
			<span class="index-name">{m.index_backend()}</span>
			<FolioArrow direction="down" />
		</a>
	</nav>
</header>

<section class="case-studies" aria-label={m.home_featured_heading()}>
	{#each featured as project (project.slug)}
		<ProjectCaseStudy {project} />
	{/each}
</section>

<section class="more" aria-labelledby="more-heading">
	<h2 id="more-heading" class="group-title">{m.additional_work()}</h2>
	<div class="more-entries">
		{#each more as project (project.slug)}
			{@const content = getProjectContent(project.slug)}
			<article id={project.anchor} tabindex="-1">
				<div>
					<h3>{content.title}</h3>
					<p class="discipline">{content.discipline}</p>
				</div>
				<div>
					<p class="case-copy">{content.summary}</p>
					{#if content.status}
						<p class="status">{content.status}</p>
					{/if}
					{#if project.artifact}
						<ProjectArtifact artifact={project.artifact} />
					{/if}
				</div>
			</article>
		{/each}
	</div>
</section>

<style>
	.work-heading {
		display: grid;
		align-items: end;
		gap: 1.5rem var(--folio-gap);
		margin-block-end: clamp(2rem, 5vw, 4rem);
	}

	.work-intro {
		max-inline-size: 55ch;
		margin-block-start: 1.15rem;
		color: var(--muted-foreground);
		font-size: clamp(1.05rem, 1.7vw, 1.25rem);
	}

	.work-index {
		display: grid;
		column-gap: 1rem;
	}

	.more {
		display: grid;
		gap: 1.2rem var(--folio-gap);
		padding-block-start: 1.5rem;
		border-block-start: 1px solid var(--folio-rule);
	}

	.more-entries article {
		display: grid;
		gap: 0.75rem 2rem;
		padding-block: 1.25rem;
		border-block-start: 1px solid var(--folio-rule);
		scroll-margin-block-start: 1rem;
	}

	.more h3 {
		font-size: 1.25rem;
		font-weight: 600;
	}

	.discipline {
		margin-block-start: 0.3rem;
		color: var(--folio-mark);
		font-size: 0.875rem;
	}

	.case-copy {
		max-inline-size: 62ch;
		color: var(--muted-foreground);
	}

	.status {
		margin-block-start: 0.5rem;
		color: var(--foreground);
		font-size: 0.9375rem;
	}

	@media (min-width: 48rem) {
		.work-heading,
		.more {
			grid-template-columns: minmax(0, 1.32fr) minmax(0, 1fr);
		}
	}

	@media (min-width: 64rem) {
		.more-entries article {
			grid-template-columns: minmax(12rem, 0.65fr) minmax(0, 1.35fr);
		}
	}
</style>
