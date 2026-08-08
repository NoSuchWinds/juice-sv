<script lang="ts" module>
	export type FancyInputUpDownProps = {
		class?: string;
		upClass?: string;
		downClass?: string;
		'aria-hidden'?: boolean;
	} & (
		| {
				upOnclick?: MouseEventHandler<HTMLElement>;
				downOnclick?: MouseEventHandler<HTMLElement>;
				actions?: never;
		  }
		| {
				actions: FancyInput.NumberFieldActions;
				upOnclick?: never;
				downOnclick?: never;
		  }
	);
</script>

<script lang="ts">
	import type { MouseEventHandler } from 'svelte/elements';
	import * as FancyInput from './index.js';
	import { cn } from '$lib/utils.js';

	const {
		class: className,
		upClass,
		downClass,
		actions,
		upOnclick,
		downOnclick,
		'aria-hidden': ariaHidden = true
	}: FancyInputUpDownProps = $props();

	const upClickHandler: MouseEventHandler<HTMLElement> = (e) => {
		if (actions) actions.increment(e);
		else if (upOnclick) upOnclick(e);
	};

	const downClickHandler: MouseEventHandler<HTMLElement> = (e) => {
		if (actions) actions.decrement(e);
		else if (downOnclick) downOnclick(e);
	};
</script>

<FancyInput.Item class={cn('grid grid-rows-2 items-stretch overflow-clip select-none', className)}>
	{#if ariaHidden}
		<div
			class="bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-end px-1 text-[.5rem]"
			aria-hidden={true}
			onclick={upClickHandler}
		>
			▲
		</div>
		<div
			class="bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-start px-1 text-[.5rem]"
			aria-hidden={true}
			onclick={downClickHandler}
		>
			▼
		</div>
	{:else}
		<button
			onclick={upClickHandler}
			class="bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-end px-1 text-[.5rem]"
			>▲</button
		>
		<button
			onclick={downClickHandler}
			class="bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-start px-1 text-[.5rem]"
			>▼</button
		>
	{/if}
</FancyInput.Item>
