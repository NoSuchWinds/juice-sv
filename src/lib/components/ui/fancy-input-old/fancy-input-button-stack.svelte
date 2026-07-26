<script lang="ts" module>
	export type FancyInputButtonStackProps = {
		class?: string;
		children?: Snippet;
		border?: '' | 'r' | 'l' | 'rl';
	};
</script>

<script lang="ts">
	import { cn } from '$lib/utils.js';
	import type { Snippet } from 'svelte';

	const { class: className, children, border = '' }: FancyInputButtonStackProps = $props();
</script>

<span
	class={cn(
		'flex flex-col overflow-clip group-[.fancy-input-root]:first:rounded-l-sm group-[.fancy-input-root]:last:rounded-r-sm',
		border.includes('r') ? 'border-r-input border-r' : '',
		border.includes('l') ? 'border-l-input border-l' : '',
		className
	)}
>
	{@render children?.()}
</span>
