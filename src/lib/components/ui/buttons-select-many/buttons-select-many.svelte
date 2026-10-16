<script lang="ts" module>
	export type ButtonsSelectManyProps = {
		orientation?: 'horizontal' | 'vertical';
		class?: string;
		children?: Snippet;
	};

	export const buttonsSelectManyVariants = tv({
		base: `${buttonish.base} flex w-fit border-none`,
		variants: {
			orientation: {
				horizontal:
					'flex-row *:first:rounded-l-md *:last:rounded-r-md [&>:not(:first-child)]:border-l-0',
				vertical:
					'flex-col *:first:rounded-t-md *:last:rounded-b-md [&>:not(:first-child)]:border-t-0'
			}
		},
		defaultVariants: {
			orientation: 'horizontal'
		}
	});
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { buttonish, cn, type Size } from '$lib/utils.js';
	import { tv } from 'tailwind-variants';

	let {
		orientation = 'horizontal',
		class: className = '',
		children
	}: ButtonsSelectManyProps = $props();
</script>

<div
	class={cn(buttonsSelectManyVariants({ orientation }), className, '')}
	data-slot="buttons-select-many"
>
	{@render children?.()}
</div>
