<script lang="ts" module>
	export type KbdShortcutProviderProps = {
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { type keycode } from './index.ts';
	import {
		type shortcutOptions,
		type kbdShortcutContext,
		setKbdShortcutContext
	} from './context.ts';

	let { children }: KbdShortcutProviderProps = $props();

	function registerShortcut(options: shortcutOptions, fn: (e: KeyboardEvent) => any) {}

	const context: kbdShortcutContext = {
		register: registerShortcut,
		targetIsInputConditions: [
			(e: KeyboardEvent) => {
				if (e.target === null) return false;
				if (!(e.target instanceof Element)) return false;
				if (e.target.closest('input') === null) return false;
				return true;
			}
		],
		addTargetIsInputCondition: (condition: (e: KeyboardEvent) => boolean) => {
			context.targetIsInputConditions.push(condition);
		},
		setTargetIsInputCondition: (condition: (e: KeyboardEvent) => boolean) => {
			context.targetIsInputConditions.length = 0;
			context.targetIsInputConditions.push(condition);
		}
	};

	setKbdShortcutContext(context);

	onMount(() => {});
</script>

{@render children?.()}
