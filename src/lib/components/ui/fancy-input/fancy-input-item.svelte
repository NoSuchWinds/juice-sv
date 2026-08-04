<script lang="ts" module>
	export type FancyInputItemProps = {
		class?: string;
		children: Snippet;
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
	import { tv } from 'tailwind-variants';

	const { class: className, children }: FancyInputItemProps = $props();
</script>

<span
	class={cn(
		fancyInputItemVariants({ bg: 'grey', doHover: true }),
		'focus-ring flex cursor-pointer items-center px-1',
		className
	)}
>
	{@render children?.()}
</span>
