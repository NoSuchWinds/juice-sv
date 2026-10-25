<script lang="ts" module>
	export type FancyInputItemProps = {
		class?: string;
		children: Snippet;
		variant?: VariantProps<typeof fancyInputItemVariants>['variant'];
		doHover?: VariantProps<typeof fancyInputItemVariants>['doHover'];
	};

	export const fancyInputItemVariants = tv({
		base: 'fancy-input-item border border-input',
		variants: {
			variant: {
				default: 'bg-secondary text-secondary-foreground',
				outline: 'bg-background',
				destructive:
					'bg-destructive/10 dark:bg-destructive/20 text-destructive border-destructive/40 focus-visible:border-destructive/50 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40'
			},
			doHover: {
				true: '',
				false: ''
			}
		},
		defaultVariants: {
			variant: 'default',
			doHover: true
		},
		compoundVariants: [
			{
				variant: 'default',
				doHover: true,
				class: 'hover:bg-secondary-hover'
			},
			{
				variant: 'outline',
				doHover: true,
				class: 'hover:bg-muted'
			},
			{
				variant: 'destructive',
				doHover: true,
				class: 'hover:bg-destructive/20 dark:hover:bg-destructive/30'
			}
		]
	});
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils.js';
	import { tv, type VariantProps } from 'tailwind-variants';

	const { class: className, children, variant, doHover }: FancyInputItemProps = $props();
</script>

<span data-subslot class={cn(fancyInputItemVariants({ variant, doHover }), className)}>
	{@render children?.()}
</span>
