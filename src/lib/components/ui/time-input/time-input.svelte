<script lang="ts" module>
	export type TimeInputProps = {
		value: Temporal.PlainTime;
		showSeconds?: boolean;
		show24Hour?: boolean;
		size?: Size;
		// hour: number;
		// minute: number;
	};
</script>

<script lang="ts">
	import { FancyInput } from '$lib/index.js';
	import { Clock } from '@lucide/svelte';
	import type { NumberFieldActions } from '../fancy-input/fancy-input-number-field.svelte';
	import Button from '../button/button.svelte';
	import type { Size } from '$lib/utils.js';

	let {
		value = $bindable(),
		showSeconds = false,
		show24Hour = true,
		size
	}: TimeInputProps = $props();

	let hour = $state(2);
	let minute = $state(23);
</script>

<FancyInput.Root data-slot="time-input" {size}>
	<FancyInput.FieldArea position="outer" class="gap-0.5 rounded-r-none focus:z-0">
		<!-- <FancyInput.ContentArea class="gap-0.5"> -->
		<FancyInput.NumberField
			class="w-[2ch]"
			valueName="hour"
			bind:value={hour}
			min={0}
			max={23}
			stringify={{ fractionDigits: 0, wholeDigits: 2 }}
			afterMin="wraparound"
			afterMax="wraparound"
			nextStrings={[':']}
		/>
		:
		<FancyInput.NumberField
			class="w-[2ch]"
			valueName="minute"
			bind:value={minute}
			min={0}
			max={59}
			shiftStep={5}
			stringify={{ fractionDigits: 0, wholeDigits: 2 }}
			afterMin={(wouldBe) => {
				minute = wouldBe + 60;
				hour = hour === 0 ? 23 : hour - 1;
			}}
			afterMax={(wouldBe) => {
				minute = wouldBe - 60;
				hour = hour === 23 ? 0 : hour + 1;
			}}
		/>
		<!-- </FancyInput.ContentArea> -->
	</FancyInput.FieldArea>
	<FancyInput.Button shape="icon" border="l">
		<Clock size={14} />
	</FancyInput.Button>
</FancyInput.Root>
