import Root, { type KbdShortcutProviderProps } from './kbd-shortcut-provider.svelte';
import { keycodes, type keycode as keycodeType } from './keycodes.ts';
import { getKbdShortcutContext } from './context.ts';

const KbdShortcutProvider = Object.assign(Root, { Root, keycodes, getKbdShortcutContext });

export { KbdShortcutProvider, type keycodeType as keycode, keycodes, getKbdShortcutContext };

export namespace KbdShortcutProvider {
	export type Props = KbdShortcutProviderProps;
	export type keycode = keycodeType;
}
