import { createContext } from 'svelte';
import { type keycode } from './keycodes.ts';

export type shortcutOptions = {
	keyCodes: keycode[];
	cancelIfTargetIsInput: boolean;
};

export type kbdShortcutContext = {
	register: (options: shortcutOptions, fn: (e: KeyboardEvent) => any) => void;
	targetIsInputConditions: ((e: KeyboardEvent) => boolean)[];
	addTargetIsInputCondition: (condition: (e: KeyboardEvent) => boolean) => void;
	setTargetIsInputCondition: (condition: (e: KeyboardEvent) => boolean) => void;
};

export const [getKbdShortcutContext, setKbdShortcutContext] = createContext<kbdShortcutContext>();
