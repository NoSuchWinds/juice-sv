import { createContext } from 'svelte';
export const [getValueContext, setValueContext] = createContext<{
	get: () => string | null;
	set: (v: string | null) => void;
}>();
