<script lang="ts" module>
	export type ButtonsSelectOneProps = {
		value: string;
		orientation?: 'horizontal' | 'vertical';
		class?: string;
		children?: Snippet;
	};

	export const buttonsSelectOneVariants = tv({
		base: `${buttonish.base} flex w-fit border-none items-stretch`,
		variants: {
			orientation: {
				horizontal:
					'flex-row *:first:rounded-l-md *:last:rounded-r-md *:first:border-l *:last:border-r',
				vertical:
					'flex-col *:first:rounded-t-md *:last:rounded-b-md *:first:border-t *:last:border-b'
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
	import { setValueContext } from './context.ts';

	let {
		value = $bindable(),
		orientation = 'horizontal',
		class: className = '',
		children
	}: ButtonsSelectOneProps = $props();

	setValueContext({
		get: () => value,
		set: (v: string) => (value = v)
	});
</script>

<div
	class={cn(buttonsSelectOneVariants({ orientation }), className, '')}
	data-slot="buttons-select-many"
	data-orientation={orientation}
>
	{@render children?.()}
</div>
