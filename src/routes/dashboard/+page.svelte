<script lang="ts">
	import TaskCard from '$lib/components/TaskCard.svelte';
	import Counter from '$lib/components/Counter.svelte';
	import type { Task, Priority } from '$lib/types/task';
	//Deprecated moved to lib/tasks.ts
	// type Priority = 'low' | 'medium' | 'high';
	//
	// type Task = {
	// 	id: number;
	// 	title: string;
	// 	description: string;
	// 	completed: boolean;
	// 	priority: Priority;
	// };

	//  type tasks explicitly
	let tasks: Task[] = [
		{
			id: 1,
			title: 'Learn Svelte',
			description: 'Understand reactivity',
			completed: false,
			priority: 'high'
		},
		{
			id: 2,
			title: 'Build Dashboard',
			description: 'Create UI components',
			completed: true,
			priority: 'medium'
		},
		{
			id: 3,
			title: 'Review TypeScript',
			description: 'Practice typed component props',
			completed: false,
			priority: 'low'
		}
	];
	// mutable state this component owns
	// $state is not just a value but a reactive signal tracked by the compiler
	let search = $state('');
	let selectedPriority = $state<Priority | 'all'>('all');

	let filteredTasks = $derived(
		tasks.filter((task) => {  // tasks.filter(...) returns a new array ; each element in that new array is an existing task object from tasks
			const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
			const matchesPriority =
				selectedPriority === 'all' || task.priority === selectedPriority; // For EACH task → evaluate conditions → return true/false → keep or discard

			return matchesSearch && matchesPriority;
		})
	);
	// think of filtered task like this
	// let result = [];
	// for (const task of tasks) {
	// 	if (/* condition */) {
	// 		result.push(task);
	// 	}
	// }

	// $derived is a Svelte-specific syntax that allows you to compute derived values based on reactive state.
	// is computed state (derived data)
	// $derived → computed from state (read-only)
	let filteredCount = $derived(filteredTasks.length);
	let pendingCount = $derived(filteredTasks.filter((task) => !task.completed).length);

	//Means:
	// “Recompute this value whenever anything inside this expression changes.”

</script>

<h1>Dashboard</h1>

<!--<Counter initial={10} />-->

<div class="my-6 space-y-4">
	<input
		bind:value={search}
		class="w-full rounded-lg border px-3 py-2"
		placeholder="Search tasks by title"
	/>

	<select bind:value={selectedPriority} class="rounded-lg border px-3 py-2">
		<option value="all">All priorities</option>
		<option value="low">Low</option>
		<option value="medium">Medium</option>
		<option value="high">High</option>
	</select>

	<p class="text-sm text-gray-600">Matching tasks: {filteredCount}</p>
	<p class="text-sm text-gray-600">Pending tasks: {pendingCount}</p>
</div>

{#if filteredTasks.length === 0}
	<p class="text-sm text-gray-500">No tasks match your filters.</p>
{:else}
	<div class="space-y-4">
<!--		The id is used by Svelte as a stable identity to track each item across updates. -->
<!--		// Loop through filteredTasks and for each item, call it task-->
		{#each filteredTasks as task (task.id)}
			<TaskCard {task} />
		{/each}
	</div>
{/if}

