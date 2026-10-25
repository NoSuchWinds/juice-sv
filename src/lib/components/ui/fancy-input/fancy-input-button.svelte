<script lang="ts" module>
	export type FancyInputButtonProps = {
		variant?: 'default' | 'outline' | 'destructive';
		shape?: 'default' | 'icon';
		class?: string;
		children?: Snippet;
		onclick?: MouseEventHandler<HTMLElement>;
		'aria-hidden'?: boolean;
	};

	export const fancyInputButtonVariants = tv({
		base: `focus-ring flex cursor-pointer items-center px-1 active:not-aria-[haspopup]:translate-y-px`,
		variants: {
			shape: {
				default: '',
				icon: "in-data-[fancy-input-size=sm]:size-7 justify-center in-data-[fancy-input-size=default]:size-8 in-data-[fancy-input-size=lg]:size-10 in-data-[fancy-input-size=xs]:size-6 [&_svg:not([class*='size-'])]:size-4 in-data-[fancy-input-size=xs]:[&_svg:not([class*='size-'])]:size-3"
			},
			variant: {
				default: fancyInputItemVariants({ variant: 'default', doHover: true }),
				outline: fancyInputItemVariants({ variant: 'outline', doHover: true }),
				destructive: fancyInputItemVariants({ variant: 'destructive', doHover: true })
			},
			defaultVariants: {
				variant: 'default',
				shape: 'default'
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
		variant = 'default',
		shape = 'default',
		class: className,
		children,
		onclick,
		'aria-hidden': ariaHide = false
	}: FancyInputButtonProps = $props();
</script>

{#if ariaHide}
	<div
		data-subslot
		class={cn(fancyInputButtonVariants({ shape, variant }), className)}
		aria-hidden={true}
		{onclick}
	>
		{@render children?.()}
	</div>
{:else}
	<button
		data-subslot
		class={cn(fancyInputButtonVariants({ shape, variant }), className)}
		{onclick}
	>
		{@render children?.()}
	</button>
{/if}
