import { createContext } from 'svelte';
import {
	type NumberFieldActions,
	type FancyInputNumberFieldProps,
	type StringifyOptions
} from './fancy-input-number-field.svelte';
import { type FancyInputFieldState } from './fancy-input-field-area.svelte';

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

export type GetNumberFieldByName = (name: string) => NumberFieldContext | undefined;

export const [getNumberFieldsContext, setNumberFieldsContext] =
	createContext<NumberFieldContext[]>();

export const [getGetNumberFieldByNameContext, setGetNumberFieldByNameContext] =
	createContext<GetNumberFieldByName>();
