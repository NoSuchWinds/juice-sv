import Root, { type KbdShortcutProviderProps } from './kbd-shortcut-provider.svelte';
import { keycodes, type keycode as keycodeType } from './keycodes.ts';

const KbdShortcutProvider = Object.assign(Root, { Root, keycodes });

export { KbdShortcutProvider, type keycodeType as keycode, keycodes };

export namespace KbdShortcutProvider {
	export type Props = KbdShortcutProviderProps;
	export type keycode = keycodeType;
}
