export type Screenshot = {
	kind: 'screenshot';
	src: `/projects/${string}/${string}`;
	alt: string;
	caption: string;
	width: number;
	height: number;
};

export type ProjectSlug =
	| 'techswop-mobile-check'
	| 'vendor-portal'
	| 'qr-document-tracker'
	| 'icare-repair-integration';

export type Project = {
	slug: ProjectSlug;
	anchor: 'mobile-apps' | 'vendor-portal' | 'qr-document-tracker' | 'backend-systems';
	placement: 'featured' | 'secondary';
	artifact?: Screenshot;
};

export const projects: readonly Project[] = [
	{
		slug: 'techswop-mobile-check',
		anchor: 'mobile-apps',
		placement: 'featured'
	},
	{
		slug: 'vendor-portal',
		anchor: 'vendor-portal',
		placement: 'featured'
	},
	{
		slug: 'qr-document-tracker',
		anchor: 'qr-document-tracker',
		placement: 'secondary'
	},
	{
		slug: 'icare-repair-integration',
		anchor: 'backend-systems',
		placement: 'secondary'
	}
];
