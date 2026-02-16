import { expect, describe, it } from 'vitest';
import { homePageMeta, aboutPageMeta, projectsPageMeta, contactPageMeta } from '$lib/metadata';

describe('Page metadata', () => {
	it('home page has correct metadata', () => {
		expect(homePageMeta.title).toBe('Home | My Portfolio');
	});

	it('about page has correct metadata', () => {
		expect(aboutPageMeta.title).toBe('About | My Portfolio');
	});

	it('projects page has correct metadata', () => {
		expect(projectsPageMeta.title).toBe('Projects | My Portfolio');
	});

	it('contact page has correct metadata', () => {
		expect(contactPageMeta.title).toBe('Contact | My Portfolio');
	});
});
