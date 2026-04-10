<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	let { children } = $props(); // In this layout component, SvelteKit passes the route content in as a children prop. $props() is the runes-mode way to read props.
</script>
<!-- Adds head content for the document-->
<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<!--This is shared UI that will stay visible across routes wrapped by this layout.-->
<nav>
	<a href="/">Home</a>
	<a href="/dashboard" data-sveltekit-preload-data>Dashboard</a>
</nav>
<!--This is where the current page gets rendered. In older mental-model terms,-->
<!--this is the layout insertion point. The @render tag is the runes-mode render mechanism for snippet props like-->
{@render children()}
