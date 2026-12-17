<script lang="ts">
	import './layout.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';
	import { siteName } from '$lib/metadata';
	import { m } from '$lib/paraglide/messages.js';
	import { getLocale, getTextDirection } from '$lib/paraglide/runtime.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const navigation = [
		{ href: '/projects', label: m.nav_projects },
		{ href: '/about', label: m.nav_about },
		{ href: '/contact', label: m.nav_contact }
	] as const;

	onMount(() => {
		const locale = getLocale();
		document.documentElement.lang = locale;
		document.documentElement.dir = getTextDirection(locale);
	});
</script>

<svelte:head>
	<title>{page.data.title ?? siteName}</title>
	{#if page.data.description}
		<meta name="description" content={page.data.description} />
	{/if}
</svelte:head>

<a class="skip-link" href="#content">{m.skip_to_content()}</a>
<header>
	<div class="site-width masthead">
		<a
			class="wordmark"
			href={resolve('/')}
			aria-current={page.route.id === '/' ? 'page' : undefined}>{siteName}</a
		>
		<div class="header-actions">
			<nav class="primary-nav" aria-label="Primary">
				{#each navigation as { href, label } (href)}
					<a href={resolve(href)} aria-current={page.route.id === href ? 'page' : undefined}
						>{label()}</a
					>
				{/each}
			</nav>
			<LanguageSwitcher />
		</div>
	</div>
</header>

<main id="content" class="site-width site-main" tabindex="-1">
	{@render children()}
</main>
