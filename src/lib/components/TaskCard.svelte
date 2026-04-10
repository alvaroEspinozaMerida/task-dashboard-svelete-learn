<script lang="ts">

	type Task = {
		id: number;
		title: string;
		description: string;
		completed: boolean;
		priority: Priority;
	}
	const { task }: { task: Task } = $props();
</script>


<div class="p-4 border rounded-xl shadow-sm bg-white">
	<h2 class="text-lg font-semibold">{task.title}</h2>
	<p class="text-gray-600">{task.description}</p>

	<span class="text-sm">
    {task.completed ? "✅ Completed" : "⏳ Pending"}
  </span>
</div>


