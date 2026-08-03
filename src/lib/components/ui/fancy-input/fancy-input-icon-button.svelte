<script lang="ts" module>
	export type FancyInputIconButtonProps = {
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
	import FancyInputButton from './fancy-input-button.svelte';

	const {
		class: className,
		children,
		border = '',
		onclick,
		ariaHide = false
	}: FancyInputIconButtonProps = $props();
</script>

<FancyInputButton
	class={cn(
		"in-data-[fancy-input-size=sm]:size-sm justify-center in-data-[fancy-input-size=default]:size-8 in-data-[fancy-input-size=lg]:size-10 in-data-[fancy-input-size=xs]:size-6 [&_svg:not([class*='size-'])]:size-4 in-data-[fancy-input-size=xs]:[&_svg:not([class*='size-'])]:size-3",
		className
	)}
	{border}
	{onclick}
	{ariaHide}
>
	{@render children?.()}
</FancyInputButton>
