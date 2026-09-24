import { createContext } from 'svelte';
import { type keycode } from './keycodes.ts';
import { uuid } from '$lib/utils.js';

export type modifierKey = 'ctrl' | 'alt' | 'shift' | 'meta';
export type modifierKeyCmdCtrl = 'cmd/ctrl' | 'alt' | 'shift';

export type shortcutOptions = {
	cancelIfTargetIsInput?: boolean;
	trigger?: 'up' | 'down' | 'press';
	repeats?: boolean; // if true, holding down the shortcut will trigger
} & (
	| {
			type?: 'modifiers';
			keyCode: keycode;
			modifiers: modifierKey[] | modifierKeyCmdCtrl[];
	  }
	| {
			type: 'exact' | 'anytime';
			keyCode: keycode | keycode[];
			modifiers: modifierKey[] | modifierKeyCmdCtrl[];
			onlyInOrder?: boolean;
	  }
);

export class kbdShortcutContext {
	defaults: {
		cancelIfTargetIsInput: boolean;
		trigger: 'up' | 'down' | 'press';
		repeats: boolean;
		onlyInOrder: boolean;
	} = {
		cancelIfTargetIsInput: true,
		trigger: 'press',
		repeats: false,
		onlyInOrder: true
	};
	private _trackAllInputs: boolean | 'auto' = 'auto';
	private _shortcuts: { id: string; options: shortcutOptions; fn: (e: KeyboardEvent) => any }[] =
		[];
	private _targetIsInputConditions: ((e: KeyboardEvent) => boolean)[] = [
		(e: KeyboardEvent) => {
			if (e.target === null) return false;
			if (!(e.target instanceof Element)) return false;
			if (e.target.closest('input') === null) return false;
			return true;
		}
	];

	register(options: shortcutOptions, fn: (e: KeyboardEvent) => any): string {
		const id = uuid();
		this._shortcuts.push({ id, options, fn });
		return id;
	}

	remove(id: string): boolean {
		try {
			const index = this._shortcuts.findIndex((e) => e.id === id);
			if (index === -1) return false;
			const deleted = this._shortcuts.splice(index, 1);
			return deleted.length !== 0;
		} catch (e) {
			console.error('kbdShortcutContext.remove error:', e);
			return false;
		}
	}

	get shortcuts(): { id: string; options: shortcutOptions; fn: (e: KeyboardEvent) => any }[] {
		return this._shortcuts;
	}

	addTargetIsInputCondition(condition: (e: KeyboardEvent) => boolean): void {
		this._targetIsInputConditions.push(condition);
	}

	setTargetIsInputCondition(condition: (e: KeyboardEvent) => boolean): void {
		this._targetIsInputConditions.length = 0;
		this._targetIsInputConditions.push(condition);
	}

	get trackAllInputs(): boolean | 'auto' {
		return this._trackAllInputs;
	}

	set trackAllInputs(v: boolean | 'auto') {
		this._trackAllInputs = v;
	}

	private get trackAllInputsComputed(): boolean {
		if (this.trackAllInputs === 'auto')
			return true; // TODO
		else return this.trackAllInputs;
	}

	mount() {
		function keydownHandler(e: KeyboardEvent) {
			console.log('down');
		}
		function keyupHandler(e: KeyboardEvent) {}
		function keypressHandler(e: KeyboardEvent) {}

		document.addEventListener('keydown', keydownHandler);
		document.addEventListener('keyup', keyupHandler);
		document.addEventListener('keypress', keypressHandler);

		return () => {
			document.removeEventListener('keydown', keydownHandler);
			document.removeEventListener('keyup', keyupHandler);
			document.removeEventListener('keypress', keypressHandler);
		};
	}
}

export const [getKbdShortcutContext, setKbdShortcutContext] = createContext<kbdShortcutContext>();
