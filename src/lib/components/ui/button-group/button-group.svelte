<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const buttonGroupVariants = tv({
		base: "[&>[data-slot]]:shadow-none shadow-xs rounded-md has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg flex w-fit items-stretch [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 [&>[data-slot=tooltip-trigger]:has(>:focus-visible)]:z-10 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
		variants: {
			orientation: {
				horizontal:
					'[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>[data-slot]]:rounded-r-none [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-fancy-input-root]>.fancy-input-item]:rounded-l-none [&>[data-slot]~[data-fancy-input-root]>.fancy-input-item:first-child]:border-l-0 [&>[data-fancy-input-root]:has(~[data-slot])>.fancy-input-item]:rounded-r-none [&>[data-slot]~[data-slot]]:border-l-0 [&>[data-slot=tooltip-trigger]:not(:has(~[data-slot]))>[data-slot]]:rounded-r-lg! [&>[data-slot=tooltip-trigger]>[data-slot]]:rounded-r-none [&>[data-slot]~[data-slot=tooltip-trigger]>[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot=tooltip-trigger]>[data-slot]]:border-l-0 [&>[data-slot]:has(~[data-slot])]:border-r-border',
				vertical:
					'[&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! flex-col [&>[data-slot]]:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0'
			}
		},
		defaultVariants: {
			orientation: 'horizontal'
		}
	});

	export type ButtonGroupOrientation = VariantProps<typeof buttonGroupVariants>['orientation'];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		orientation = 'horizontal',
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		orientation?: ButtonGroupOrientation;
	} = $props();
</script>

<div
	bind:this={ref}
	role="group"
	data-slot="button-group"
	data-orientation={orientation}
	class={cn(buttonGroupVariants({ orientation }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
