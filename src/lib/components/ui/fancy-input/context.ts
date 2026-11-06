import { createContext } from 'svelte';
import { type NumberFieldActions, type StringifyOptions } from './fancy-input-number-field.svelte';
import { type OrderedListFieldActions } from './fancy-input-ordered-list-field.svelte';
import { type FancyInputFieldState } from './fancy-input-field-area.svelte';

export type FieldContext = NumberFieldContext | OrderedListFieldContext<any>;

export type NumberFieldContext = {
	fieldType: 'number';
	name: string;
	fieldState: FancyInputFieldState;
	min: number;
	max: number;
	isValid: (value: number | null) => boolean;
	nextStrings: string[];
	caseSensitiveNextStrings: boolean;
	nextFn: (keystrokeBuffer: string, context: NumberFieldContext) => boolean;
	dragDistance: number;
	actions: NumberFieldActions;
} & (
	| {
			stringifyType: 'options';
			stringify: StringifyOptions;
			destringify: undefined;
	  }
	| {
			stringifyType: 'functions';
			stringify: (value: number) => string;
			destringify: (stringValue: string) => number | null;
	  }
);

export type OrderedListFieldContext<Val extends string> = {
	fieldType: 'orderedlist';
	name: string;
	fieldState: FancyInputFieldState;
	// min: number;
	// max: number;
	// isValid: (value: number | null) => boolean;
	nextStrings: string[];
	caseSensitiveNextStrings: boolean;
	nextFn: (keystrokeBuffer: string, context: OrderedListFieldContext<Val>) => boolean;
	dragDistance: number;
	actions: OrderedListFieldActions<Val>;
};
// & (
// 	| {
// 			stringifyType: 'options';
// 			stringify: StringifyOptions;
// 			destringify: undefined;
// 	  }
// 	| {
// 			stringifyType: 'functions';
// 			stringify: (value: number) => string;
// 			destringify: (stringValue: string) => number | null;
// 	  }
// );

export type GetFieldByName = (name: string) => FieldContext | undefined;

export const [getFieldsContext, setFieldsContext] = createContext<FieldContext[]>();

export const [getGetFieldByNameContext, setGetFieldByNameContext] = createContext<GetFieldByName>();
