<script lang="ts" module>
	export type FancyInputButtonProps = {
		shape?: 'default' | 'icon';
		class?: string;
		children?: Snippet;
		border?: '' | 'r' | 'l' | 'rl';
		onclick?: MouseEventHandler<HTMLElement>;
		'aria-hidden'?: boolean;
	};

	export const fancyInputButtonVariants = tv({
		base: `focus-ring flex cursor-pointer items-center px-1 ${fancyInputItemVariants({ bg: 'grey', doHover: true })}`,
		variants: {
			shape: {
				default: '',
				icon: "in-data-[fancy-input-size=sm]:size-sm justify-center in-data-[fancy-input-size=default]:size-8 in-data-[fancy-input-size=lg]:size-10 in-data-[fancy-input-size=xs]:size-6 [&_svg:not([class*='size-'])]:size-4 in-data-[fancy-input-size=xs]:[&_svg:not([class*='size-'])]:size-3"
			}
		}
	});
</script>

<script lang="ts">
	import { cn } from '$lib/utils.js';
	import { fancyInputItemVariants } from './index.ts';
	import type { Snippet } from 'svelte';
	import type { MouseEventHandler } from 'svelte/elements';
	import { tv } from 'tailwind-variants';

	const {
		shape = 'default',
		class: className,
		children,
		border = '',
		onclick,
		'aria-hidden': ariaHide = false
	}: FancyInputButtonProps = $props();
</script>

{#if ariaHide}
	<div
		data-subslot
		class={cn(
			fancyInputButtonVariants({ shape }),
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
		data-subslot
		class={cn(
			fancyInputButtonVariants({ shape }),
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
