<script lang="ts" module>
	export type NumberInputProps = {
		value: number;
		editable?: boolean;
		min: number;
		max: number;
		step?: number;
		altStep?: number;
		shiftStep?: number;
		stringify?: FancyInput.StringifyOptions;
		size?: Size;
		class?: string;
		style?: string;
		defaultValue?: number;
	};
</script>

<script lang="ts">
	import { FancyInput } from '$lib/index.js';
	import type { Size } from '$lib/utils.js';

	let {
		value = $bindable(),
		editable = true,
		min,
		max,
		step = 1,
		altStep = NaN,
		shiftStep = NaN,
		size,
		stringify = {
			fractionDigits: 0,
			wholeDigits: 1,
			prefix: '',
			suffix: '',
			addPlusOnPositives: false
		},
		class: className = '',
		style = '',
		defaultValue
	}: NumberInputProps = $props();

	let maxWidth: number = $derived.by(() => {
		const sign = min < 0 || stringify.addPlusOnPositives ? 1 : 0;
		const wholeDigits = Math.max(
			stringify.wholeDigits ?? 1,
			Math.floor(Math.log10(Math.abs(max))) + 1
		);
		const decimalPoint = (stringify.fractionDigits ?? 0) > 0 ? 1 : 0;
		const fractionDigits = stringify.fractionDigits ?? 0;
		const prefixLength = stringify.prefix?.length ?? 0;
		const suffixLength = stringify.suffix?.length ?? 0;
		return sign + wholeDigits + decimalPoint + fractionDigits + prefixLength + suffixLength;
	});

	let actions: FancyInput.NumberFieldActions | undefined = $state();
</script>

<FancyInput.Root data-slot="number-input" {size} class={className} {style}>
	<FancyInput.FieldArea position="outer" class="gap-0.5 rounded-r-none focus:z-0">
		<FancyInput.NumberField
			class="justify-end"
			style={`width: ${maxWidth}ch;`}
			valueName="value"
			bind:value
			{min}
			{max}
			{step}
			{altStep}
			{shiftStep}
			{stringify}
			bind:actions
			{defaultValue}
		/>
	</FancyInput.FieldArea>
	<FancyInput.UpDown {actions} />
</FancyInput.Root>
