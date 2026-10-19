<script lang="ts">
	import { cn } from '$lib/utils.js';
	import type { Snippet } from 'svelte';

	let { children, class: className = '' }: { children: Snippet; class?: string } = $props();
</script>

<div
	class={cn(
		'flex min-h-48 items-center justify-center overflow-scroll rounded-md border',
		className
	)}
>
	<div class="p-8">
		{@render children?.()}
	</div>
</div>
