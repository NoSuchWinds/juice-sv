<script lang="ts" module>
	export type FancyInputNumberFieldProps = {
		class?: string;
		valueName: string;
	};
</script>

<script lang="ts">
	import { v4 as uuidv4 } from 'uuid';

	import { cn } from '$lib/utils.js';
	import { getContext } from 'svelte';
	import { FancyInputSubValueNumerical, type FancyInputSubValue } from './index.js';

	const { class: className = '', valueName }: FancyInputNumberFieldProps = $props();

	const uuid = uuidv4();

	let textInput: HTMLInputElement;

	const getSubValueByName: (name: string) => FancyInputSubValue | undefined =
		getContext('getSubValueByName');
	const thisSubValue = getSubValueByName(valueName);
	if (!(thisSubValue instanceof FancyInputSubValueNumerical))
		throw new Error(
			`FancyInputNumberField for subvalue "${valueName}: subvalue not found or not numerical!"`
		);
</script>

<div
	data-fancy-input-field
	data-fancy-input-number-field
	data-value-name={valueName}
	class={cn(
		'fancy-input-number-field relative flex items-center self-stretch slashed-zero tabular-nums',
		thisSubValue.fieldState === 'focus' || thisSubValue.fieldState === 'edit' ? 'bg-Highlight' : '',
		className
	)}
>
	<div
		class={cn('relative h-min leading-none tabular-nums')}
		data-fancy-input-field
		data-fancy-input-number-field
		data-value-name={valueName}
	>
		<div data-fancy-input-field data-fancy-input-number-field data-value-name={valueName}>
			{thisSubValue.textValue}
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
