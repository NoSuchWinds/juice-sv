<script lang="ts">
	import type { HTMLInputAttributes, HTMLInputTypeAttribute } from 'svelte/elements';
	import { cn, type WithElementRef, buttonish } from '$lib/utils.js';
	import { type VariantProps, tv } from 'tailwind-variants';

	const inputVariants = tv({
		base: `focus-ring ${buttonish.base}`,
		variants: {
			size: {
				default: `px-2.5 ${buttonish.default}`,
				xs: `px-2 ${buttonish.xs}`,
				sm: `px-3 ${buttonish.sm}`,
				lg: `px-3.5 ${buttonish.lg}`
			}
		}
	});

	type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

	type Props = WithElementRef<
		// TODO: we have to Omit 'size' because it we're using it for visuals but it already exists on HTMLInputAttributes. This is probably bad. What is 'size' used for on inputs usually?
		Omit<HTMLInputAttributes, 'type' | 'size'> &
			({ type: 'file'; files?: FileList } | { type?: InputType; files?: undefined })
	> & {
		size?: 'xs' | 'sm' | 'default' | 'lg';
	};

	let {
		ref = $bindable(null),
		value = $bindable(),
		type,
		files = $bindable(),
		class: className,
		size = 'default',
		...restProps
	}: Props = $props();
</script>

{#if type === 'file'}
	<input
		bind:this={ref}
		data-slot="input"
		data-size={size}
		class={cn(
			inputVariants({ size }),
			'focus-ring selection:bg-primary dark:bg-input/30 selection:text-primary-foreground border-input ring-offset-background placeholder:text-muted-foreground flex w-full min-w-0 border bg-transparent pt-1.5 font-medium shadow-xs disabled:cursor-not-allowed disabled:opacity-50',
			className
		)}
		type="file"
		bind:files
		bind:value
		{...restProps}
	/>
{:else}
	<input
		bind:this={ref}
		data-slot="input"
		data-size={size}
		class={cn(
			inputVariants({ size }),
			'focus-ring border-input bg-background selection:bg-primary dark:bg-input/30 selection:text-primary-foreground ring-offset-background placeholder:text-muted-foreground flex w-full min-w-0 border py-1 shadow-xs disabled:cursor-not-allowed disabled:opacity-50',
			className
		)}
		{type}
		bind:value
		{...restProps}
	/>
{/if}

<!-- TODO: px too large on default and lg -->
