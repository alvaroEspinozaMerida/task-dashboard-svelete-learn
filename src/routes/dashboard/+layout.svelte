
<!--“a route-level layout that wraps all pages under a route and provides shared UI like sidebar/navigation”-->
<!-- src/routes/dashboard/+layout.svelte -->
<script lang="ts">
	let { children } = $props();
</script>

<div class="grid grid-cols-[220px_1fr] gap-6">
	<aside class="rounded-xl border p-4">
		<h2 class="text-lg font-semibold">Sidebar</h2>
		<nav class="mt-4 space-y-2">
			<a href="/dashboard" class="block hover:underline">Overview</a>
			<a href="/dashboard/tasks" class="block hover:underline">Tasks</a>
		</nav>
	</aside>

	<section>
		{@render children()}
	</section>
</div>