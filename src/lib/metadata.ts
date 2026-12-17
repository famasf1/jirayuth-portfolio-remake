import { m } from '$lib/paraglide/messages.js';

export const siteName = 'Jirayuth';

export const homePageMeta = () => ({
	title: m.meta_home_title(),
	description: m.meta_home_description()
});

export const aboutPageMeta = () => ({
	title: m.meta_about_title(),
	description: m.meta_about_description()
});

export const projectsPageMeta = () => ({
	title: m.meta_projects_title(),
	description: m.meta_projects_description()
});

export const contactPageMeta = () => ({
	title: m.meta_contact_title(),
	description: m.meta_contact_description()
});
