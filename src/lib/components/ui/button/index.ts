import Root, {
	type ButtonProps,
	type ButtonSize,
	type ButtonVariant,
	buttonVariants
} from './button.svelte';

const Button = Object.assign(Root, {
	variants: buttonVariants,
	Root: Root
});

export { Button };

export namespace Button {
	export type Props = ButtonProps;
	export type Size = ButtonSize;
	export type Variant = ButtonVariant;
}
