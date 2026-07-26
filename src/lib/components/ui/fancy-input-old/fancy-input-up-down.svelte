<script lang="ts" module>
	export type FancyInputUpDownProps = {
		border?: '' | 'r' | 'l' | 'rl';
		class?: string;
		upClass?: string;
		downClass?: string;
		upOnclick?: MouseEventHandler<HTMLElement>;
		downOnclick?: MouseEventHandler<HTMLElement>;
		ariaHide?: boolean;
	};
</script>

<script lang="ts">
	import type { MouseEventHandler } from 'svelte/elements';
	import * as FancyInput from './index.js';
	import { cn } from '$lib/utils.js';

	const {
		border = '',
		class: className,
		upClass,
		downClass,
		upOnclick,
		downOnclick,
		ariaHide = true
	}: FancyInputUpDownProps = $props();
</script>

<FancyInput.ButtonStack {border} class="grid grid-rows-2">
	<FancyInput.ButtonStackItem
		class={cn('flex items-end text-[.5rem]', upClass)}
		onclick={upOnclick}
		{ariaHide}
	>
		▲
	</FancyInput.ButtonStackItem>
	<FancyInput.ButtonStackItem
		class={cn('flex items-start text-[.5rem]', downClass)}
		onclick={downOnclick}
		{ariaHide}
	>
		▼
	</FancyInput.ButtonStackItem>
</FancyInput.ButtonStack>
