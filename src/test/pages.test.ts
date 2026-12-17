import { expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { getProjectContent } from '$lib/project-content';
import { projects } from '$lib/projects';

it('keeps the four work cases distinct and the two primary entry points stable', () => {
	expect(projects.map(({ anchor }) => anchor)).toEqual([
		'mobile-apps',
		'vendor-portal',
		'qr-document-tracker',
		'backend-systems'
	]);
	expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
	expect(
		projects.filter(({ placement }) => placement === 'featured').map(({ slug }) => slug)
	).toEqual(['techswop-mobile-check', 'vendor-portal']);
});

it.each(['techswop-mobile-check', 'vendor-portal'] as const)(
	'gives %s an explicit role, problem, three decisions, evidence and implementation stack',
	(slug) => {
		const content = getProjectContent(slug);
		expect(content.role?.trim()).not.toBe('');
		expect(content.problem?.trim()).not.toBe('');
		expect(content.decisions).toHaveLength(3);
		for (const decision of content.decisions) {
			expect(decision.title.trim()).not.toBe('');
			expect(decision.body.trim()).not.toBe('');
			expect(decision.proof.trim()).not.toBe('');
		}
		expect(content.stack?.trim()).not.toBe('');
	}
);

it('discloses authorship and AI assistance without inventing outcomes', () => {
	expect(getProjectContent('techswop-mobile-check').role).toContain(
		'without AI-generated implementation'
	);
	expect(getProjectContent('vendor-portal').role).toContain(
		'using AI for most implementation work'
	);
});

it('keeps QR status honest and presents iCare as maintenance rather than a build case', () => {
	expect(getProjectContent('qr-document-tracker').status).toBe('Built, not yet in production.');
	expect(getProjectContent('icare-repair-integration').summary).toContain(
		'not a system I built from scratch'
	);
	expect(projects.find(({ anchor }) => anchor === 'backend-systems')?.artifact).toBeUndefined();
});

it.each(projects)('registers a real local file for $slug when it uses a screenshot', (project) => {
	const artifact = project.artifact;
	if (!artifact) return;

	expect(artifact.kind).toBe('screenshot');
	expect(artifact.src).toMatch(new RegExp(`^/projects/${project.slug}/[\\w.-]+$`));
	expect(existsSync(`static${artifact.src}`)).toBe(true);
	expect(artifact.width).toBeGreaterThan(0);
	expect(artifact.height).toBeGreaterThan(0);
	expect(artifact.alt.trim()).not.toBe('');
	expect(artifact.caption.trim()).not.toBe('');
});
