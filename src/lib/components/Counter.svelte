<script lang="ts">
	let {initial}: {initial: number} = $props();
	let count = $state(initial);
	let double = $derived(count * 2);
</script>

<button
	class="px-4 py-2 bg-blue-500 text-white rounded"
	onclick={() => count++}
>
	Count: {count}
</button>
<h1>Value doubled is {double}</h1>

