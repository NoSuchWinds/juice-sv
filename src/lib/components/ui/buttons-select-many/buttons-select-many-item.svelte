<script lang="ts" module>
	export type ButtonsSelectManyItemProps = {
		checked: boolean;
		size?: Size | IconSize;
		class?: string;
		children?: Snippet;
		tooltipContent?: Snippet | string;
	};

	export const buttonsSelectManyItemVariants = tv({
		base: `border cursor-pointer text-sm focus-ring font-medium active:not-aria-[haspopup]:translate-y-px inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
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
			checked: {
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
	import { Tooltip } from '$lib/index.js';

	let {
		checked = $bindable(),
		size = 'default',
		class: className = '',
		children,
		tooltipContent
	}: ButtonsSelectManyItemProps = $props();
</script>

{#if tooltipContent}
	<Tooltip.Root>
		<Tooltip.Trigger
			data-subslot
			class={cn(buttonsSelectManyItemVariants({ size, checked }), '', className)}
			aria-pressed={checked}
			data-slot="buttons-select-many-item"
			onclick={() => {
				checked = !checked;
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
		class={cn(buttonsSelectManyItemVariants({ size, checked }), '', className)}
		aria-pressed={checked}
		data-slot="buttons-select-many-item"
		onclick={() => {
			checked = !checked;
		}}
	>
		{@render children?.()}
	</button>
{/if}
