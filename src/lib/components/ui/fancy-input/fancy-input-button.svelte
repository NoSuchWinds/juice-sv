<script lang="ts" module>
	export type FancyInputButtonProps = {
		class?: string;
		children?: Snippet;
		border?: '' | 'r' | 'l' | 'rl';
		onclick?: MouseEventHandler<HTMLElement>;
		ariaHide?: boolean;
	};
</script>

<script lang="ts">
	import { cn } from '$lib/utils.js';
	import type { Snippet } from 'svelte';
	import type { MouseEventHandler } from 'svelte/elements';

	const {
		class: className,
		children,
		border = '',
		onclick,
		ariaHide = false
	}: FancyInputButtonProps = $props();
</script>

{#if ariaHide}
	<div
		class={cn(
			'border-input bg-secondary text-secondary-foreground hover:bg-secondary-hover focus-ring flex items-center border px-1',
			// 'group-[.fancy-input-root]:first:rounded-l-sm group-[.fancy-input-root]:last:rounded-r-sm',
			// border.includes('r') ? 'border-r-input border-r' : '',
			// border.includes('l') ? 'border-l-input border-l' : '',
			className
		)}
		aria-hidden={true}
		{onclick}
	>
		{@render children?.()}
	</div>
{:else}
	<button
		data-fancy-input-slot="button"
		class={cn(
			'border-input bg-secondary text-secondary-foreground hover:bg-secondary-hover focus-ring flex cursor-pointer items-center border px-1',
			// 'group-[.fancy-input-root]:first:rounded-l-sm group-[.fancy-input-root]:last:rounded-r-sm',
			// border.includes('r') ? 'border-r-input border-r' : '',
			// border.includes('l') ? 'border-l-input border-l' : '',
			className
		)}
		{onclick}
	>
		{@render children?.()}
	</button>
{/if}
