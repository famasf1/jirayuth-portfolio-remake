<script lang="ts">
	import ProjectArtifact from '$lib/components/ProjectArtifact.svelte';
	import { m } from '$lib/paraglide/messages.js';
	import { getProjectContent } from '$lib/project-content';
	import type { Project } from '$lib/projects';

	let { project }: { project: Project } = $props();
	const content = $derived(getProjectContent(project.slug));
</script>

<article id={project.anchor} class="case-study" tabindex="-1">
	<div class="case-overview">
		<header class="case-heading">
			<h2>{content.title}</h2>
			<p class="discipline">{content.discipline}</p>
			<p class="case-summary">{content.summary}</p>
			{#if content.role}
				<p class="case-role"><strong>{m.case_role()}.</strong> {content.role}</p>
			{/if}
		</header>
		{#if content.problem}
			<section class="case-problem" aria-label={m.case_problem()}>
				<h3>{m.case_problem()}</h3>
				<p>{content.problem}</p>
			</section>
		{/if}
	</div>

	{#if project.artifact}
		<ProjectArtifact artifact={project.artifact} eager={project.anchor === 'mobile-apps'} />
	{/if}

	{#if content.decisions.length > 0}
		<section class="decisions" aria-labelledby={`${project.slug}-decisions`}>
			<h3 id={`${project.slug}-decisions`}>{m.case_decisions()}</h3>
			<div class="decision-list">
				{#each content.decisions as decision (decision.title)}
					<section class="decision">
						<h4>{decision.title}</h4>
						<div class="decision-body">
							<p>{decision.body}</p>
							<p class="decision-proof">
								<strong>{m.case_proof()}.</strong>
								{decision.proof}
							</p>
						</div>
					</section>
				{/each}
			</div>
		</section>
	{/if}

	{#if content.stack}
		<p class="case-stack"><strong>{m.case_stack()}.</strong> {content.stack}</p>
	{/if}
</article>

<style>
	.case-study {
		display: grid;
		gap: clamp(1.75rem, 4vw, 3rem);
		padding-block: clamp(1.4rem, 3vw, 2.4rem) clamp(2.75rem, 6vw, 5rem);
		border-block-start: 1px solid var(--folio-rule);
		scroll-margin-block-start: 1rem;
	}

	.case-overview {
		display: grid;
		gap: 1.5rem var(--folio-gap);
	}

	.case-heading h2 {
		max-inline-size: 18ch;
		font-size: clamp(2rem, 4.2vw, 3.4rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.032em;
		text-wrap: balance;
	}

	.discipline {
		margin-block-start: 0.5rem;
		color: var(--folio-mark);
		font-size: 0.9375rem;
	}

	.case-summary {
		max-inline-size: 48ch;
		margin-block-start: 1.1rem;
		font-size: clamp(1.1rem, 1.7vw, 1.35rem);
		line-height: 1.45;
	}

	.case-role {
		max-inline-size: 58ch;
		margin-block-start: 0.9rem;
		color: var(--muted-foreground);
	}

	.case-role strong,
	.case-stack strong,
	.decision-proof strong {
		color: var(--foreground);
		font-weight: 600;
	}

	.case-problem {
		max-inline-size: 60ch;
	}

	.case-problem h3,
	.decisions > h3 {
		font-size: 1.15rem;
		font-weight: 600;
		line-height: 1.3;
	}

	.case-problem p {
		margin-block-start: 0.65rem;
		color: var(--muted-foreground);
	}

	.decisions > h3 {
		margin-block-end: 0.8rem;
	}

	.decision {
		display: grid;
		gap: 0.65rem 2rem;
		padding-block: 1.3rem;
		border-block-start: 1px solid var(--folio-rule);
	}

	.decision h4 {
		max-inline-size: 30ch;
		font-size: clamp(1.15rem, 2vw, 1.45rem);
		font-weight: 600;
		line-height: 1.25;
		text-wrap: balance;
	}

	.decision-body {
		max-inline-size: 68ch;
	}

	.decision-body p + p {
		margin-block-start: 0.75rem;
	}

	.decision-proof {
		color: var(--muted-foreground);
	}

	.case-stack {
		max-inline-size: 75ch;
		color: var(--muted-foreground);
		font-size: 0.9375rem;
	}

	@media (min-width: 48rem) {
		.case-overview {
			grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
		}
	}

	@media (min-width: 64rem) {
		.decision {
			grid-template-columns: minmax(14rem, 0.65fr) minmax(0, 1.35fr);
		}
	}
</style>
