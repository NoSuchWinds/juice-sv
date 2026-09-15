<script lang="ts" module>
	export type KbdShortcutProviderProps = {
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	let { children }: KbdShortcutProviderProps = $props();

	function registerShortcut(fn: (e: KeyboardEvent) => any) {}

	onMount(() => {});
</script>

{@render children?.()}
