<!-- Deprecated. Use Fields directly inside FieldArea. -->
<script lang="ts" module>
	export type FancyInputContentAreaProps = {
		class?: string;
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { cn } from '$lib/utils.js';
	import type { Snippet } from 'svelte';

	const { class: className, children }: FancyInputContentAreaProps = $props();
</script>

<div class={cn('mx-1 flex items-center', className)}>
	{@render children?.()}
</div>
