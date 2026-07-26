<script lang="ts" module>
	export type FancyInputRootProps = {
		class?: string;
		children?: Snippet;
		'data-slot'?: string;
	};

	// TODO: doubleclick event is prevented from bubbling
	// TODO: widget is 26px high; should be 24
	// TODO: when label is clicked, widget should be focused
	// TODO: ~~make one that can deal with powers as well as decimals~~
	// TODO: fix: shift + up/down highlights text
	// TODO: implement read-only mode
	// TODO: implement better-than-floating-point precision
	// TODO: customizably multiple fields to allow for input of, say, time
</script>

<script lang="ts">
	import { cn } from '$lib/utils.js';
	import type { Snippet } from 'svelte';

	const {
		class: className,
		children,
		'data-slot': dataSlot = 'fancy-input'
	}: FancyInputRootProps = $props();
</script>

<span
	class={cn(
		'fancy-input-root bg-background text-foreground border-input group inline-flex h-7 rounded-sm border shadow-xs select-none',
		className
	)}
	data-slot={dataSlot}
	role="group"
>
	{@render children?.()}
</span>
