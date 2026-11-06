<script lang="ts" module>
	export type FancyInputOrderedListFieldProps<Val extends string> = {
		valueName: string;
		value: Val;
		values: { value: Val; display: string; aliases?: string[] }[];
		dragDistance?: number;
		afterMin?: 'stop' | 'wraparound' | ((event: MouseEvent | KeyboardEvent | null) => void);
		afterMax?: 'stop' | 'wraparound' | ((event: MouseEvent | KeyboardEvent | null) => void);
		beforeChange?: (oldValue: Val, newValue: Val, event: MouseEvent | KeyboardEvent | null) => void;
		afterChange?: (oldValue: Val, newValue: Val, event: MouseEvent | KeyboardEvent | null) => void;
		nextStrings?: string[]; // strings that will move focus to the next field when typed
		caseSensitiveNextStrings?: boolean; // if true, nextStrings are case-sensitive. Default: false
		nextFn?: (keystrokeBuffer: string, context: OrderedListFieldContext<Val>) => boolean; // function that returns true if we should move focus to the next field
		actions?: OrderedListFieldActions<Val>;
		class?: string;
		style?: string;
	} & (
		| {
				defaultValue?: Val;
				ondblclick?: never;
		  }
		| {
				ondblclick?: EventHandler;
				defaultValue?: never;
		  }
	);

	export type OrderedListFieldActions<Val extends string> = {
		setValue: (value: Val) => void;
		increment: (event?: MouseEvent | KeyboardEvent | null) => void;
		decrement: (event?: MouseEvent | KeyboardEvent | null) => void;
	};
</script>

<script lang="ts" generics="Val extends string">
	import { cn } from '$lib/utils.js';
	import { getFieldsContext, type OrderedListFieldContext } from './context.ts';
	import type { FancyInputFieldState } from './fancy-input-field-area.svelte';
	import { onMount } from 'svelte';
	import type { EventHandler } from 'svelte/elements';

	let {
		valueName,
		value = $bindable(),
		values,
		dragDistance = 12,
		afterMin = 'stop',
		afterMax = 'stop',
		beforeChange = () => {},
		afterChange = () => {},
		nextStrings = [],
		caseSensitiveNextStrings = false,
		nextFn = () => false,
		actions = $bindable(),
		class: className = '',
		style = '',
		defaultValue,
		ondblclick
	}: FancyInputOrderedListFieldProps<Val> = $props();

	function increment(event: MouseEvent | KeyboardEvent | null, dir: 1 | -1) {
		// let stepToUse = step;
		// if (event instanceof KeyboardEvent || event instanceof MouseEvent) {
		// 	if (event.shiftKey && !isNaN(shiftStep)) stepToUse = shiftStep;
		// 	else if (event.altKey && !isNaN(altStep)) stepToUse = altStep;
		// }
		// const oldValue = value;
		// const newValue = value + stepToUse * dir;
		// beforeChange(oldValue, newValue, event);
		// if (newValue > max) {
		// 	if (afterMax === 'stop') value = max;
		// 	// TODO: doesn't work with shiftStep
		// 	else if (afterMax === 'wraparound') value = min;
		// 	else afterMax(newValue, event);
		// } else if (newValue < min) {
		// 	if (afterMin === 'stop') value = min;
		// 	else if (afterMin === 'wraparound') value = max;
		// 	else afterMin(newValue, event);
		// } else value = newValue;
		// afterChange(oldValue, value, event);

		const oldValue = value;
		const oldIndex = values.findIndex((e) => e.value === oldValue);
		if (oldIndex === -1) {
			console.warn(
				`FancyInput.OrderedListField increment(): current value ${oldValue} not found in \`values\`.`
			);
			return;
		}
		const newIndex = oldIndex + dir;
		beforeChange(oldValue, values[newIndex].value, event); // TODO: this needs to happen after we work out what the new value is (based on afterMax etc) but before we set it.
		if (newIndex > values.length - 1) {
			if (afterMax === 'stop') value = values[values.length - 1].value;
			else if (afterMax === 'wraparound') value = values[0].value;
			else afterMax(event);
		} else if (newIndex < 0) {
			if (afterMin === 'stop') value = values[0].value;
			else if (afterMin === 'wraparound') value = values[values.length - 1].value;
			else afterMin(event);
		}
		afterChange(oldValue, value, event);
	}
	actions = {
		setValue: (newValue: Val) => {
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

	let fieldState: FancyInputFieldState = $state('display');

	let textInput: HTMLInputElement;

	let numberFields = getFieldsContext();
	const thisField: OrderedListFieldContext<Val> = {
		fieldType: 'orderedlist',
		get name() {
			return valueName;
		},
		get fieldState() {
			return fieldState;
		},
		set fieldState(newState: FancyInputFieldState) {
			fieldState = newState;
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
		actions
	} as OrderedListFieldContext<Val>;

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
			{value}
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
