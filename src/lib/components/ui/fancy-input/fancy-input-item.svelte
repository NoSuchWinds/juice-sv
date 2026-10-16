<script lang="ts" module>
	export type FancyInputItemProps = {
		class?: string;
		children: Snippet;
		bg?: VariantProps<typeof fancyInputItemVariants>['bg'];
		doHover?: VariantProps<typeof fancyInputItemVariants>['doHover'];
	};

	export const fancyInputItemVariants = tv({
		base: 'fancy-input-item border border-input',
		variants: {
			bg: {
				blank: '',
				grey: 'bg-secondary text-secondary-foreground'
			},
			doHover: {
				true: '',
				false: ''
			}
		},
		compoundVariants: [
			{
				bg: 'blank',
				doHover: true,
				class: 'hover:bg-muted'
			},
			{
				bg: 'grey',
				doHover: true,
				class: 'hover:bg-secondary-hover'
			}
		]
	});
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils.js';
	import { tv, type VariantProps } from 'tailwind-variants';

	const { class: className, children, bg, doHover }: FancyInputItemProps = $props();
</script>

<span data-subslot class={cn(fancyInputItemVariants({ bg, doHover }), className)}>
	{@render children?.()}
</span>
