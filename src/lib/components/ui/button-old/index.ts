import Root, {
	type ButtonProps,
	type ButtonSize,
	type ButtonVariant,
	buttonVariants
} from './button-old.svelte';

const ButtonOld = Object.assign(Root, {
	variants: buttonVariants,
	Root: Root
});

export { ButtonOld };

export namespace ButtonOld {
	export type Props = ButtonProps;
	export type Size = ButtonSize;
	export type Variant = ButtonVariant;
}
