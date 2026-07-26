<script lang="ts" module>
	export type TimeInputProps = {
		time: Temporal.PlainTime;
		showSeconds?: boolean;
		show24Hour?: boolean;
		// hour: number;
		// minute: number;
	};
</script>

<script lang="ts">
	import { FancyInput } from '$lib/index.js';
	import { Clock } from '@lucide/svelte';

	let { time = $bindable(), showSeconds = false, show24Hour = true }: TimeInputProps = $props();

	let values = $state([
		new FancyInput.SubValueNumerical({
			name: 'hour',
			order: 0,
			value: time.hour,
			min: 0,
			max: 23,
			afterMin: 'wrapAround',
			afterMax: 'wrapAround',
			stringify: {
				fractionDigits: 0,
				wholeDigits: 2
			}
		}),
		new FancyInput.SubValueNumerical({
			name: 'minute',
			order: 1,
			value: time.minute,
			shiftStep: 5,
			min: 0,
			max: 59,
			afterMin: (getSubValueByName) => {
				getSubValueByName('minute')?.setValue(59);
				getSubValueByName('hour')?.increment(null, -1);
			},
			afterMax: (getSubValueByName) => {
				getSubValueByName('minute')?.setValue(0);
				getSubValueByName('hour')?.increment(null, +1);
			},
			stringify: {
				fractionDigits: 0,
				wholeDigits: 2
			}
		})
	]);
</script>

<FancyInput.Root>
	<FancyInput.Provider position="outer" class="rounded-r-none focus:z-0" bind:values>
		<FancyInput.ContentArea class="gap-0.5">
			<FancyInput.NumberField2 valueName="hour" />
			:
			<FancyInput.NumberField2 valueName="minute" />
		</FancyInput.ContentArea>
	</FancyInput.Provider>
	<FancyInput.Button border="l">
		<Clock size={14} />
	</FancyInput.Button>
</FancyInput.Root>
