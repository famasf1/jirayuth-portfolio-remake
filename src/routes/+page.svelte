<script lang="ts">
	import { Button } from '$lib/ui/button';
</script>

<svelte:head>
	<meta name="description" content="My portfolio website showcasing my work and skills" />
</svelte:head>

<section class="py-20 text-center">
	<h1 class="mb-4 text-4xl font-bold">Hi, I'm a Developer</h1>
	<p class="mb-8 text-xl text-muted-foreground">Building beautiful web experiences</p>
	<div class="flex justify-center gap-4">
		<Button onclick={() => (window.location.href = '/projects')}>View My Work</Button>
		<Button variant="outline" onclick={() => (window.location.href = '/contact')}
			>Get in Touch</Button
		>
	</div>
</section>

<section class="py-16">
	<h2 class="mb-8 text-center text-2xl font-semibold">What I Do</h2>
	<div class="mx-auto grid max-w-4xl gap-8 px-4 md:grid-cols-3">
		<div class="rounded-lg border p-6">
			<h3 class="mb-2 font-semibold">Web Development</h3>
			<p class="text-muted-foreground">Building modern, responsive websites</p>
		</div>
		<div class="rounded-lg border p-6">
			<h3 class="mb-2 font-semibold">UI/UX Design</h3>
			<p class="text-muted-foreground">Creating intuitive user interfaces</p>
		</div>
		<div class="rounded-lg border p-6">
			<h3 class="mb-2 font-semibold">Full Stack</h3>
			<p class="text-muted-foreground">End-to-end application development</p>
		</div>
	</div>
</section>
