<script lang="ts" module>
	export type FancyInputNumberFieldProps = {
		valueName: string;
		value: number;
		min: number;
		max: number;
		step?: number;
		shiftStep?: number;
		altStep?: number;
		dragDistance?: number;
		afterMin?:
			'stop' | 'wraparound' | ((wouldBe: number, event: MouseEvent | KeyboardEvent | null) => void);
		afterMax?:
			'stop' | 'wraparound' | ((wouldBe: number, event: MouseEvent | KeyboardEvent | null) => void);
		beforeChange?: (
			oldValue: number,
			newValue: number,
			event: MouseEvent | KeyboardEvent | null
		) => void;
		afterChange?: (
			oldValue: number,
			newValue: number,
			event: MouseEvent | KeyboardEvent | null
		) => void;
		nextStrings?: string[]; // strings that will move focus to the next field when typed
		caseSensitiveNextStrings?: boolean; // if true, nextStrings are case-sensitive. Default: false
		nextFn?: (keystrokeBuffer: string, context: NumberFieldContext) => boolean; // function that returns true if we should move focus to the next field
		actions?: NumberFieldActions;
		class?: string;
		style?: string;
	} & (
		| {
				stringify?: StringifyOptions;
				destringify?: never;
		  }
		| {
				stringify: (value: number) => string;
				destringify: (stringValue: string) => number | null;
		  }
	) &
		(
			| {
					defaultValue?: number;
					ondblclick?: never;
			  }
			| {
					ondblclick?: EventHandler;
					defaultValue?: never;
			  }
		);

	export type StringifyOptions = {
		fractionDigits?: number; // digits after the decimal place
		wholeDigits?: number; // min # of digits before the decimal place (to pad with leading 0s). 1 for no padding.
		prefix?: string; // string inserted before the number. Default: ""
		suffix?: string; // string inserted after the number. Default: ""
		addPlusOnPositives?: boolean; // "+12.3" instead of "12.3", to match "-12.3". Default: false
	};

	export type NumberFieldActions = {
		setValue: (value: number) => void;
		increment: (event?: MouseEvent | KeyboardEvent | null) => void;
		decrement: (event?: MouseEvent | KeyboardEvent | null) => void;
	};
</script>

<script lang="ts">
	import { v4 as uuidv4 } from 'uuid';

	import { cn, formatNum } from '$lib/utils.js';
	import {
		// getGetNumberFieldByNameContext,
		getNumberFieldsContext,
		type NumberFieldContext
	} from './context.ts';
	import type { FancyInputFieldState } from './fancy-input-field-area.svelte';
	import { onMount } from 'svelte';
	import type { EventHandler } from 'svelte/elements';

	let {
		valueName,
		value = $bindable(),
		min,
		max,
		step = 1,
		shiftStep = NaN,
		altStep = NaN,
		dragDistance = 12,
		afterMin = 'stop',
		afterMax = 'stop',
		beforeChange = () => {},
		afterChange = () => {},
		stringify = { fractionDigits: 0, wholeDigits: 1 },
		destringify,
		nextStrings = [],
		caseSensitiveNextStrings = false,
		nextFn = () => false,
		actions = $bindable(),
		class: className = '',
		style = '',
		defaultValue,
		ondblclick
	}: FancyInputNumberFieldProps = $props();

	function increment(event: MouseEvent | KeyboardEvent | null, dir: 1 | -1) {
		let stepToUse = step;
		if (event instanceof KeyboardEvent || event instanceof MouseEvent) {
			if (event.shiftKey && !isNaN(shiftStep)) stepToUse = shiftStep;
			else if (event.altKey && !isNaN(altStep)) stepToUse = altStep;
		}
		const oldValue = value;
		const newValue = value + stepToUse * dir;
		beforeChange(oldValue, newValue, event);
		if (newValue > max) {
			if (afterMax === 'stop') value = max;
			// TODO: doesn't work with shiftStep
			else if (afterMax === 'wraparound') value = min;
			else afterMax(newValue, event);
		} else if (newValue < min) {
			if (afterMin === 'stop') value = min;
			else if (afterMin === 'wraparound') value = max;
			else afterMin(newValue, event);
		} else value = newValue;
		afterChange(oldValue, value, event);
	}
	actions = {
		setValue: (newValue: number) => {
			beforeChange(value, newValue, null);
			value = newValue;
			afterChange(value, newValue, null);
		},
		increment: (event?: MouseEvent | KeyboardEvent | null) => {
			increment(event || null, 1);
		},
		decrement: (event?: MouseEvent | KeyboardEvent | null) => {
			increment(event || null, -1);
		}
	};

	let stringValue: string = $derived.by(() => {
		if (typeof stringify === 'object') {
			let result: string = formatNum(
				value,
				stringify.fractionDigits ?? 0,
				stringify.wholeDigits ?? 1
			);
			if (stringify.addPlusOnPositives && value >= 0) result = '+' + result;
			result = (stringify.prefix || '') + result + (stringify.suffix || '');
			return result;
		} else {
			let result = stringify(value);
			return result;
		}
	});

	let fieldState: FancyInputFieldState = $state('display');

	let textInput: HTMLInputElement;

	let numberFields = getNumberFieldsContext();
	const thisField: NumberFieldContext = {
		fieldType: 'number',
		get name() {
			return valueName;
		},
		get fieldState() {
			return fieldState;
		},
		set fieldState(newState: FancyInputFieldState) {
			fieldState = newState;
		},
		get min() {
			return min;
		},
		get max() {
			return max;
		},
		isValid(value: number | null) {
			return value !== null && value >= min && value <= max;
		},
		get nextStrings() {
			return nextStrings;
		},
		get caseSensitiveNextStrings() {
			return caseSensitiveNextStrings;
		},
		get nextFn() {
			return nextFn;
		},
		get dragDistance() {
			return dragDistance;
		},
		actions,
		get stringifyType() {
			return typeof stringify === 'function' && destringify ? 'functions' : 'options';
		},
		get stringify() {
			return stringify;
		},
		get destringify() {
			return destringify;
		}
	} as NumberFieldContext;

	onMount(() => {
		numberFields.push(thisField);

		return () => {
			const index = numberFields.findIndex((e) => e.name === thisField.name);
			if (index !== -1) {
				numberFields.splice(index, 1);
			}
		};
	});

	// const getSubValueByName: (name: string) => FancyInputSubValue | undefined =
	// 	getContext('getSubValueByName');
	// const thisSubValue = getSubValueByName(valueName);
	// if (!(thisSubValue instanceof FancyInputSubValueNumerical))
	// 	throw new Error(
	// 		`FancyInputNumberField for subvalue "${valueName}: subvalue not found or not numerical!"`
	// 	);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	data-fancy-input-field
	data-fancy-input-number-field
	data-value-name={valueName}
	class={cn(
		'fancy-input-number-field relative flex cursor-ns-resize items-center self-stretch slashed-zero tabular-nums',
		fieldState === 'focus' || fieldState === 'edit' ? 'bg-Highlight' : '',
		className
	)}
	{style}
	ondblclick={(e) => {
		if (ondblclick) ondblclick(e);
		else if (defaultValue !== undefined) value = defaultValue;
	}}
>
	<div class={cn('relative h-min leading-none tabular-nums')}>
		<div>
			{stringValue}
		</div>
		<!-- <input
      data-value-name={valueName}
      bind:this={textInput}
      type="text"
      name=""
      id=""
      class="absolute inset-0 bg-background {fieldState === 'textedit'
        ? 'inline'
        : 'hidden'}"
    /> -->
	</div>
</div>
