import { test, expect } from '@playwright/test';
import { projects, type ProjectSlug } from '../src/lib/projects';
import { publicContact } from '../src/lib/profile';

const projectTitles: Record<ProjectSlug, string> = {
	'techswop-mobile-check': 'TechSwop Mobile Check',
	'vendor-portal': 'Vendor Portal',
	'qr-document-tracker': 'QR Document Tracker',
	'icare-repair-integration': 'iCare Repair Integration'
};

const pages = [
	['/', 'Home', 'Hi, I’m Jirayuth.', 'Flutter and SvelteKit'],
	['/about', 'About', 'About', 'application development'],
	['/projects', 'Projects', 'Engineering, beyond the interface.', 'Engineering case studies'],
	['/contact', 'Contact', 'Contact', 'Public contact']
] as const;

for (const [path, title, heading, description] of pages) {
	test(`${path} has localized metadata and shared navigation`, async ({ page }) => {
		expect((await page.goto(path))?.status()).toBe(200);
		await expect(page).toHaveTitle(`${title} | Jirayuth`);
		await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
		await expect(page.locator('meta[name="description"]')).toHaveAttribute(
			'content',
			new RegExp(description)
		);
		await expect(page.locator('html')).toHaveAttribute('lang', 'en');
		await expect(page.getByRole('main')).toHaveCount(1);
		const nav = page.getByRole('navigation', { name: 'Primary' });
		await expect(nav.getByRole('link', { name: 'Projects' })).toBeVisible();
		await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
		await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible();
		await expect(page.getByRole('group', { name: 'Language' })).toBeVisible();
		if (path !== '/') {
			await expect(nav.getByRole('link', { name: title })).toHaveAttribute('aria-current', 'page');
		}
	});
}

test('follows Home actions and updates metadata on navigation', async ({ page }) => {
	await page.goto('/');
	const main = page.getByRole('main');
	await main.getByRole('link', { name: 'View selected work' }).click();
	await expect(page).toHaveTitle('Projects | Jirayuth');
	await page.goBack();
	await expect(page).toHaveTitle('Home | Jirayuth');
	await main.getByRole('link', { name: 'Contact' }).click();
	await expect(page).toHaveTitle('Contact | Jirayuth');
	if (publicContact) {
		await expect(main.getByRole('link', { name: publicContact.label })).toHaveAttribute(
			'href',
			publicContact.href
		);
	} else {
		await expect(main.getByText('No public contact details are listed.')).toBeVisible();
		await expect(main.getByRole('link')).toHaveCount(0);
	}
});

test('opens selected work from About through the shared link', async ({ page }) => {
	await page.goto('/about');
	await page.getByRole('main').getByRole('link', { name: 'View selected work' }).click();
	await expect(page).toHaveTitle('Projects | Jirayuth');
});

test('all four project anchors are directly addressable', async ({ page }) => {
	for (const { anchor, slug } of projects) {
		await page.goto(`/projects#${anchor}`);
		await expect(
			page.locator(`#${anchor}`).getByRole('heading', { name: projectTitles[slug] })
		).toBeInViewport();
	}
});

test('presents substantial engineering evidence for both lead cases', async ({ page }) => {
	await page.goto('/projects');
	await expect(page.locator('.case-study')).toHaveCount(2);
	await expect(page.locator('.decision')).toHaveCount(6);
	await expect(page.getByRole('heading', { name: 'Engineering decisions' })).toHaveCount(2);
	await expect(page.locator('.decision-proof')).toHaveCount(6);
	await expect(page.locator('.case-stack')).toHaveCount(2);
	for (const title of [
		'Prefer evidence over a guessed IMEI.',
		'Retest only what failed.',
		'Measure elapsed time, not timer ticks.',
		'Preserve the draft through live updates.',
		'Make form ownership explicit.',
		'Key rows by identity, not position.'
	]) {
		await expect(page.getByRole('heading', { name: title })).toBeVisible();
	}
	await expect(page.getByText('needsCrop', { exact: false })).toBeVisible();
	await expect(page.getByText('retainBidForm', { exact: false })).toBeVisible();
	await expect(
		page.getByText('without AI-generated implementation', { exact: false })
	).toBeVisible();
	await expect(
		page.getByText('using AI for most implementation work', { exact: false })
	).toBeVisible();
	await expect(page.locator('#qr-document-tracker')).toContainText('Built, not yet in production.');
	await expect(page.locator('#backend-systems')).toContainText('.NET Framework');
	await expect(page.locator('#backend-systems')).toContainText('not a system I built from scratch');
});

test.describe('keyboard and client navigation', () => {
	test.use({ reducedMotion: 'reduce', viewport: { width: 320, height: 820 } });

	test('opens each lead case directly from the homepage work index', async ({ page }) => {
		for (const project of projects.filter(({ placement }) => placement === 'featured')) {
			const title = projectTitles[project.slug];
			await page.goto('/');
			const index = page.getByRole('region', { name: 'Featured projects' });
			await index.getByRole('link', { name: title }).click();
			await expect(page).toHaveURL(new RegExp(`/projects#${project.anchor}$`));
			await expect(
				page.locator(`#${project.anchor}`).getByRole('heading', { name: title })
			).toBeInViewport();
		}
	});

	test('follows the skip link and all three work links by keyboard', async ({ page }) => {
		const main = page.getByRole('main');
		for (const [position, anchor] of [
			[0, 'mobile-apps'],
			[1, 'vendor-portal'],
			[2, 'backend-systems']
		] as const) {
			await page.goto('/projects');
			const links = page.getByRole('navigation', { name: 'Case index' }).getByRole('link');
			await expect(links.first()).toBeVisible();
			await page.evaluate(() => {
				if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
			});
			await page.keyboard.press('Tab');
			await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
			await page.keyboard.press('Enter');
			await expect(main).toBeFocused();
			await page.keyboard.press('Tab');
			for (let i = 0; i < position; i++) await page.keyboard.press('Tab');
			const link = links.nth(position);
			await expect(link).toBeFocused();
			await page.keyboard.press('Enter');
			await expect(page).toHaveURL(new RegExp(`#${anchor}$`));
			await expect(page.locator(`#${anchor}`)).toBeFocused();
			await expect(page.locator(`#${anchor}`).getByRole('heading').first()).toBeInViewport();
		}
	});
});

test.describe('preferred language and persistence', () => {
	test.use({ locale: 'th-TH' });

	test('detects Thai, preserves URLs and lets the manual choice win after reload', async ({
		page
	}) => {
		await page.goto('/projects');
		await expect(page.locator('html')).toHaveAttribute('lang', 'th');
		await expect(page).toHaveTitle('ผลงาน | Jirayuth');
		await expect(
			page.getByRole('heading', { level: 1, name: 'วิศวกรรมที่มากกว่าหน้าจอ' })
		).toBeVisible();

		await page.getByRole('button', { name: 'English', exact: true }).click();
		await expect(page).toHaveTitle('Projects | Jirayuth');
		await expect(page.locator('html')).toHaveAttribute('lang', 'en');
		expect(await page.evaluate(() => localStorage.getItem('PARAGLIDE_LOCALE'))).toBe('en');
		await page.reload();
		await expect(page).toHaveTitle('Projects | Jirayuth');
		expect(page.url()).not.toContain('/en');

		await page.getByRole('button', { name: 'ไทย', exact: true }).click();
		await expect(page).toHaveTitle('ผลงาน | Jirayuth');
		expect(await page.evaluate(() => localStorage.getItem('PARAGLIDE_LOCALE'))).toBe('th');
		await page.reload();
		await expect(page).toHaveTitle('ผลงาน | Jirayuth');
		expect(page.url()).not.toContain('/th');
	});
});

test('falls back to English when neither storage nor a supported browser language is available', async ({
	browser
}) => {
	const context = await browser.newContext({ locale: 'fr-FR' });
	await context.addInitScript(() => {
		Object.defineProperty(window, 'localStorage', {
			get() {
				throw new DOMException('Storage unavailable', 'SecurityError');
			}
		});
	});
	const page = await context.newPage();
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await expect(page).toHaveTitle('Home | Jirayuth');
	await context.close();
});

for (const locale of ['en', 'th'] as const) {
	test.describe(`${locale} responsive case studies`, () => {
		test.use({ locale: locale === 'th' ? 'th-TH' : 'en-US' });

		for (const width of [1440, 768, 767, 360, 320]) {
			test(`keeps detailed work readable at ${width}px`, async ({ page }) => {
				await page.setViewportSize({ width, height: 900 });
				await page.goto('/projects');
				await expect(page.locator('.case-study')).toHaveCount(2);
				await expect(page.locator('.decision')).toHaveCount(6);
				await page.evaluate(() => document.fonts.ready);
				await expect(
					page.getByRole('navigation', { name: locale === 'th' ? 'สารบัญผลงาน' : 'Case index' })
				).toBeInViewport();
				const first = page.locator('.case-study').first();
				const [title, problem] = await Promise.all([
					first.locator('.case-heading').boundingBox(),
					first.locator('.case-problem').boundingBox()
				]);
				expect(title).not.toBeNull();
				expect(problem).not.toBeNull();
				if (width >= 768) {
					expect(problem!.x).toBeGreaterThan(title!.x + title!.width);
				} else {
					expect(problem!.y).toBeGreaterThan(title!.y + title!.height);
				}
				expect(
					await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
				).toBe(true);
			});
		}
	});
}

test('loads the original decorative artwork only on Home', async ({ page }) => {
	await page.goto('/');
	const art = page.locator('img[src$="/art/device-section.svg"]');
	await expect(art).toHaveAttribute('alt', '');
	await expect(art).toHaveJSProperty('naturalWidth', 920);
	await page.goto('/projects');
	await expect(page.locator('img[src$="/art/device-section.svg"]')).toHaveCount(0);
});

test('only displays screenshots registered as project artifacts', async ({ page }) => {
	await page.goto('/projects');
	const entries = projects.filter(({ artifact }) => artifact?.kind === 'screenshot');
	await expect(page.getByRole('main').getByRole('img')).toHaveCount(entries.length);
	for (const { anchor, artifact } of entries) {
		if (!artifact) continue;
		const image = page.locator(`#${anchor}`).getByRole('img', { name: artifact.alt });
		await image.scrollIntoViewIfNeeded();
		await expect(image).toHaveJSProperty('naturalWidth', artifact.width);
		await expect(image).toHaveJSProperty('naturalHeight', artifact.height);
		await expect(page.locator(`#${anchor} figcaption`)).toHaveText(artifact.caption);
	}
});

test('serves the SPA shell and returns 404 for an unknown project path', async ({
	page,
	request
}) => {
	await page.goto('/projects');
	await expect(page.locator('script').first()).toBeAttached();
	expect((await request.get('/projects/not-a-project')).status()).toBe(404);
});
