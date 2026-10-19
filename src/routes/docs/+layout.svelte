<script lang="ts">
	import type { LayoutProps } from '../$types.js';
	import { page } from '$app/state';
	import './styles.css';
	import { cn } from '$lib/utils.js';
	import { components } from './component-registry.ts';

	let { children, data }: LayoutProps = $props();
</script>

<div class="m-4 grid grid-cols-[16rem_1fr_16rem]">
	<div class="sticky top-4 h-[85vh] overflow-y-scroll pt-[7vh]">
		<nav class="flex flex-col gap-1">
			<a
				href="/docs"
				class={cn(
					'hover:bg-muted w-max rounded px-2 py-0.5 transition-colors',
					page.route.id === '/docs' && 'bg-secondary hover:bg-secondary-hover'
				)}>Home</a
			>
			<a
				href="/docs/installation"
				class={cn(
					'hover:bg-muted w-max rounded px-2 py-0.5 transition-colors',
					page.route.id === '/docs/installation' && 'bg-secondary hover:bg-secondary-hover'
				)}>Installation</a
			>
			<a
				href="/docs/customization"
				class={cn(
					'hover:bg-muted w-max rounded px-2 py-0.5 transition-colors',
					page.route.id === '/docs/customization' && 'bg-secondary hover:bg-secondary-hover'
				)}>Customization</a
			>
			<a
				href="/docs/style-guide"
				class={cn(
					'hover:bg-muted w-max rounded px-2 py-0.5 transition-colors',
					page.route.id === '/docs/style-guide' && 'bg-secondary hover:bg-secondary-hover'
				)}>Style guide</a
			>
			<a
				href="/docs/components"
				class={cn(
					'hover:bg-muted w-max rounded px-2 py-0.5 transition-colors',
					page.route.id === '/docs/components' && 'bg-secondary hover:bg-secondary-hover'
				)}>Components</a
			>
			<div class="border-border/50 ml-3 flex flex-col gap-1 border-l pl-1">
				{#each components as component}
					<a
						href="/docs/components/{component.id}"
						class={cn(
							'hover:bg-muted w-max rounded px-2 py-0.5 transition-colors',
							page.route.id === `/docs/components/${component.id}` &&
								'bg-secondary hover:bg-secondary-hover'
						)}>{component.name}</a
					>
				{/each}
			</div>
		</nav>
	</div>
	<div class="mx-auto">
		<div
			class="prose prose-code:bg-secondary prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-code:px-1 prose-code:py-0.5 w-max"
		>
			{@render children?.()}
		</div>
	</div>
</div>
