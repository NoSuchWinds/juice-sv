<script lang="ts" module>
	export type ButtonsSelectOneItemProps = {
		value: string;
		size?: Size | IconSize;
		class?: string;
		children?: Snippet;
		tooltipContent?: Snippet | string;
	};

	export const buttonsSelectOneItemVariants = tv({
		base: `in-data-[orientation="horizontal"]:border-y in-data-[orientation="vertical"]:border-x cursor-pointer text-sm focus-ring font-medium active:not-aria-[haspopup]:translate-y-px inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
		variants: {
			size: {
				default: `${buttonish.default} px-4`,
				xs: `${buttonish.xs} px-2`,
				sm: `${buttonish.sm} px-2.5`,
				lg: `${buttonish.lg} px-5`,
				icon: `${buttonish.icon}`,
				'icon-xs': `${buttonish['icon-xs']}`,
				'icon-sm': `${buttonish['icon-sm']}`,
				'icon-lg': `${buttonish['icon-lg']}`
			},
			selected: {
				true: 'bg-primary hover:bg-primary/80 text-primary-foreground',
				false: 'hover:bg-muted'
			}
		},
		defaultVariants: {
			size: 'default'
		}
	});
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { buttonish, cn, type IconSize, type Size } from '$lib/utils.js';
	import { tv } from 'tailwind-variants';
	import { getValueContext } from './context.ts';
	import { Tooltip } from '$lib/index.js';

	let {
		value,
		size = 'default',
		class: className = '',
		children,
		tooltipContent
	}: ButtonsSelectOneItemProps = $props();

	let selectedValue = getValueContext();
	let selected = $derived(value === selectedValue.get());
</script>

{#if tooltipContent}
	<Tooltip.Root>
		<Tooltip.Trigger
			data-subslot
			class={cn(buttonsSelectOneItemVariants({ size, selected }), '', className)}
			aria-pressed={selected}
			data-slot="buttons-select-many-item"
			onclick={() => {
				selectedValue.set(value);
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
		class={cn(buttonsSelectOneItemVariants({ size, selected }), '', className)}
		aria-pressed={selected}
		data-slot="buttons-select-many-item"
		onclick={() => {
			selectedValue.set(value);
		}}
	>
		{@render children?.()}
	</button>
{/if}
