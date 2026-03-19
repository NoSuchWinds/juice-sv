import Root, { type NumberInputProps } from './number-input.svelte';

const NumberInput = Object.assign(Root, {
	Root
});

export { NumberInput };

export namespace NumberInput {
	export type Props = NumberInputProps;
}
