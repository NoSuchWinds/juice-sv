import { createContext } from 'svelte';
export const [getValueContext, setValueContext] = createContext<{
	get: () => string;
	set: (v: string) => void;
}>();
