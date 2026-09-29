<script lang="ts" module>
	export type ResizeObserverProviderProps = {
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { setResizeObserverContext, SharedResizeObserver } from './context.js';

	let { children }: ResizeObserverProviderProps = $props();

	setResizeObserverContext(new SharedResizeObserver());
</script>

{@render children?.()}
