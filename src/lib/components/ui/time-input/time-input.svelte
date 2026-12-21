<script lang="ts" module>
	export type TimeInputProps = {
		value: Temporal.PlainTime;
		showSeconds?: boolean;
		// show24Hour?: boolean;
		size?: Size;
	};
</script>

<script lang="ts">
	import { FancyInput } from '$lib/index.js';
	import { Clock } from '@lucide/svelte';
	import type { NumberFieldActions } from '../fancy-input/fancy-input-number-field.svelte';
	import type { Size } from '$lib/utils.js';

	let {
		value = $bindable(),
		showSeconds = false,
		// show24Hour = true,
		size
	}: TimeInputProps = $props();

	// svelte-ignore non_reactive_update
	let hourActions: NumberFieldActions,
		minuteActions: NumberFieldActions,
		secondActions: NumberFieldActions;

	function setHour(val: number) {
		value = value.with({ hour: val });
	}
	function setMinute(val: number) {
		value = value.with({ minute: val });
	}
	function setSecond(val: number) {
		value = value.with({ second: val });
	}
</script>

<FancyInput.Root data-slot="time-input" {size}>
	<FancyInput.FieldArea position="outer" class="gap-0.5">
		<FancyInput.NumberField
			class="w-[2ch]"
			valueName="hour"
			bind:value={() => value.hour, setHour}
			bind:actions={hourActions}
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
			bind:value={() => value.minute, setMinute}
			bind:actions={minuteActions}
			min={0}
			max={59}
			shiftStep={5}
			stringify={{ fractionDigits: 0, wholeDigits: 2 }}
			afterMin={(wouldBe) => {
				setMinute(wouldBe + 60);
				hourActions.decrement();
			}}
			afterMax={(wouldBe) => {
				setMinute(wouldBe - 60);
				hourActions.increment();
			}}
			nextStrings={[':']}
		/>
		{#if showSeconds}
			:
			<FancyInput.NumberField
				class="w-[2ch]"
				valueName="second"
				bind:value={() => value.second, setSecond}
				bind:actions={secondActions}
				min={0}
				max={59}
				shiftStep={5}
				stringify={{ fractionDigits: 0, wholeDigits: 2 }}
				afterMin={(wouldBe) => {
					setSecond(wouldBe + 60);
					minuteActions.decrement();
				}}
				afterMax={(wouldBe) => {
					setSecond(wouldBe - 60);
					minuteActions.increment();
				}}
				nextStrings={[':']}
			/>
		{/if}
	</FancyInput.FieldArea>
	<FancyInput.Button shape="icon" border="l">
		<Clock size={14} />
	</FancyInput.Button>
</FancyInput.Root>
