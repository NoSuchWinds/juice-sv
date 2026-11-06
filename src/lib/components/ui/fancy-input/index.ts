import Root, { type FancyInputRootProps } from './fancy-input-root.svelte';
import Item, { type FancyInputItemProps, fancyInputItemVariants } from './fancy-input-item.svelte';
import Button, {
	type FancyInputButtonProps,
	fancyInputButtonVariants
} from './fancy-input-button.svelte';
import ButtonStack, { type FancyInputButtonStackProps } from './fancy-input-button-stack.svelte';
import ButtonStackItem, {
	type FancyInputButtonStackItemProps
} from './fancy-input-button-stack-item.svelte';
import UpDown, { type FancyInputUpDownProps } from './fancy-input-up-down.svelte';
import NumberField, {
	type FancyInputNumberFieldProps,
	type StringifyOptions,
	type NumberFieldActions
} from './fancy-input-number-field.svelte';
import OrderedListField, {
	type FancyInputOrderedListFieldProps,
	type OrderedListFieldActions
} from './fancy-input-ordered-list-field.svelte';
import FieldArea, {
	// FancyInputSubValueNumerical,
	// FancyInputSubValueOrderedList,
	// type FancyInputSubValue,
	type FancyInputFieldAreaProps
} from './fancy-input-field-area.svelte';

export {
	Root,
	type FancyInputRootProps,
	type FancyInputRootProps as RootProps,
	Item,
	type FancyInputItemProps,
	type FancyInputItemProps as ItemProps,
	fancyInputItemVariants,
	fancyInputItemVariants as itemVariants,
	Button,
	type FancyInputButtonProps,
	type FancyInputButtonProps as ButtonProps,
	fancyInputButtonVariants,
	fancyInputButtonVariants as buttonVariants,
	ButtonStack,
	type FancyInputButtonStackProps,
	type FancyInputButtonStackProps as ButtonStackProps,
	ButtonStackItem,
	type FancyInputButtonStackItemProps,
	type FancyInputButtonStackItemProps as ButtonStackItemProps,
	UpDown,
	type FancyInputUpDownProps,
	type FancyInputUpDownProps as UpDownProps,
	NumberField,
	type FancyInputNumberFieldProps,
	type FancyInputNumberFieldProps as NumberFieldProps,
	type StringifyOptions,
	type StringifyOptions as NumberFieldStringifyOptions,
	type NumberFieldActions,
	type NumberFieldActions as NumberFieldActionsType,
	OrderedListField,
	type FancyInputOrderedListFieldProps,
	type FancyInputOrderedListFieldProps as OrderedListFieldProps,
	type OrderedListFieldActions,
	FieldArea,
	// FancyInputSubValueNumerical,
	// FancyInputSubValueNumerical as SubValueNumerical,
	// FancyInputSubValueOrderedList,
	// FancyInputSubValueOrderedList as SubValueOrderedList,
	// type FancyInputSubValue,
	// type FancyInputSubValue as SubValue,
	type FancyInputFieldAreaProps,
	type FancyInputFieldAreaProps as FieldAreaProps
};
