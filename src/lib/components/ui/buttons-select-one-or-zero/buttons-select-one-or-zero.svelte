<script lang="ts" module>
	export type ButtonsSelectOneOrZeroProps = {
		value: string | null;
		orientation?: 'horizontal' | 'vertical';
		class?: string;
		children?: Snippet;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils.js';
	import { setValueContext } from './context.ts';
	import { ButtonsSelectOne } from '$lib/index.js';

	let {
		value = $bindable(),
		orientation = 'horizontal',
		class: className = '',
		children
	}: ButtonsSelectOneOrZeroProps = $props();

	setValueContext({
		get: () => value,
		set: (v: string | null) => (value = v)
	});
</script>

<div
	class={cn(ButtonsSelectOne.rootVariants({ orientation }), className)}
	data-slot="buttons-select-many"
	data-orientation={orientation}
>
	{@render children?.()}
</div>
