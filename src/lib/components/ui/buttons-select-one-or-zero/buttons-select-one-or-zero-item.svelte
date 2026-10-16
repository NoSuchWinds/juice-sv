<script lang="ts" module>
	export type ButtonsSelectOneOrZeroItemProps = {
		value: string;
		size?: Size | IconSize;
		class?: string;
		children?: Snippet;
		tooltipContent?: Snippet | string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn, type IconSize, type Size } from '$lib/utils.js';
	import { getValueContext } from './context.ts';
	import { Tooltip, ButtonsSelectOne } from '$lib/index.js';

	let {
		value,
		size = 'default',
		class: className = '',
		children,
		tooltipContent
	}: ButtonsSelectOneOrZeroItemProps = $props();

	let selectedValue = getValueContext();
	let selected = $derived(value === selectedValue.get());
</script>

{#if tooltipContent}
	<Tooltip.Root>
		<Tooltip.Trigger
			data-subslot
			class={cn(ButtonsSelectOne.itemVariants({ size, selected }), '', className)}
			aria-pressed={selected}
			data-slot="buttons-select-many-item"
			onclick={() => {
				if (selected) selectedValue.set(null);
				else selectedValue.set(value);
			}}
		>
			{@render children?.()}
		</Tooltip.Trigger>
		<Tooltip.Content>
			{#if typeof tooltipContent === 'string'}
				{tooltipContent}
			{:else}
				{@render tooltipContent()}
			{/if}
		</Tooltip.Content>
	</Tooltip.Root>
{:else}
	<button
		data-subslot
		class={cn(ButtonsSelectOne.itemVariants({ size, selected }), '', className)}
		aria-pressed={selected}
		data-slot="buttons-select-many-item"
		onclick={() => {
			if (selected) selectedValue.set(null);
			else selectedValue.set(value);
		}}
	>
		{@render children?.()}
	</button>
{/if}
