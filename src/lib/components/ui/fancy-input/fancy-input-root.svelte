<script lang="ts" module>
	export type FancyInputRootProps = {
		size?: 'xs' | 'sm' | 'default' | 'lg';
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
	import { cn, buttonish } from '$lib/utils.js';
	import type { Snippet } from 'svelte';
	import { type VariantProps, tv } from 'tailwind-variants';

	const fancyInputRootVariants = tv({
		base: `border-none ${buttonish.base}`,
		variants: {
			size: {
				default: `${buttonish.default}`,
				xs: `${buttonish.xs}`,
				sm: `${buttonish.sm}`,
				lg: `${buttonish.lg}`
			}
		}
	});

	const {
		size = 'default',
		class: className,
		children,
		'data-slot': dataSlot = 'fancy-input'
	}: FancyInputRootProps = $props();
</script>

<span
	class={cn(
		fancyInputRootVariants({ size }),
		'fancy-input-root bg-background text-foreground group inline-flex select-none',
		'**:focus-visible:z-10 [&>[data-fancy-input-slot]~[data-fancy-input-slot]:not([aria-hidden=true])]:border-l-0',
		'[&>[data-fancy-input-slot]]:rounded-md [&>[data-fancy-input-slot]:has(~[data-fancy-input-slot])]:rounded-r-none [&>[data-fancy-input-slot]~[data-fancy-input-slot]]:rounded-l-none',
		className
	)}
	data-fancy-input-root
	data-slot={dataSlot}
	data-size={size}
	data-fancy-input-size={size}
	role="group"
>
	{@render children?.()}
</span>
