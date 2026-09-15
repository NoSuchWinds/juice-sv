import Root, { type KbdShortcutProviderProps } from './kbd-shortcut-provider.svelte';

const KbdShortcutProvider = Object.assign(Root, { Root });

export { KbdShortcutProvider };

export namespace KbdShortcutProvider {
	export type Props = KbdShortcutProviderProps;
}
