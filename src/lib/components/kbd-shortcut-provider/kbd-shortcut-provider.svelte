<script lang="ts" module>
	export type KbdShortcutProviderProps = {
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { type keycode } from './index.ts';
	import { type shortcutOptions, kbdShortcutContext, setKbdShortcutContext } from './context.ts';
	import { uuid } from '$lib/utils.js';
	import { ShoppingBag } from '@lucide/svelte';

	let { children }: KbdShortcutProviderProps = $props();

	const context = new kbdShortcutContext();

	setKbdShortcutContext(context);

	onMount(context.mount);
</script>

{@render children?.()}
