<script lang="ts" module>
	export type FancyInputFieldState =
		'display' | 'possibledrag' | 'drag' | 'focus' | 'edit' | 'textedit';

	export type FancyInputFieldAreaProps = {
		position: 'inner' | 'outer';
		keystrokeTime?: number; // time in ms to wait before resetting the keystroke buffer. Default: 1000
		class?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { cn } from '$lib/utils.js';
	import { onMount, type Snippet } from 'svelte';
	import {
		// setGetNumberFieldByNameContext,
		setNumberFieldsContext,
		type NumberFieldContext
	} from './context.ts';

	let {
		position,
		class: className,
		children,
		keystrokeTime = 1000
	}: FancyInputFieldAreaProps = $props();

	let numberFields: NumberFieldContext[] = $state([]);
	setNumberFieldsContext(numberFields);

	let bigState: FancyInputFieldState = $state('display');
	let currentSubValueName: string | null = $state(null);
	let currentSubValue: NumberFieldContext | null = $derived.by(() => {
		if (currentSubValueName === null) return null;
		let subValue = numberFields.find((e) => e.name === currentSubValueName);
		return subValue ?? null;
	});

	let fieldArea: HTMLSpanElement;

	let keystrokeBuffer: string = '';
	let lastKeystrokeTime: number = -Infinity;

	$effect(() => {
		// sync bigState to individual subvalue fieldStates
		if (bigState === 'display' || currentSubValueName === null) {
			numberFields.forEach((subValue) => (subValue.fieldState = 'display'));
		} else if (bigState === 'focus') {
			numberFields.forEach((subValue) => (subValue.fieldState = 'display'));
			if (currentSubValue) currentSubValue.fieldState = 'focus';
		}
		keystrokeBuffer = '';
		lastKeystrokeTime = -Infinity;
	});

	function nextField(): boolean {
		if (currentSubValueName === null) return false;
		let currentIndex = numberFields.findIndex((sv) => sv.name === currentSubValueName);
		if (currentIndex === -1) return false;
		if (currentIndex < numberFields.length - 1) {
			currentSubValueName = numberFields[currentIndex + 1].name;
			return true;
		} else return false;
	}
	function prevField(): boolean {
		if (currentSubValueName === null) return false;
		let currentIndex = numberFields.findIndex((sv) => sv.name === currentSubValueName);
		if (currentIndex === -1) return false;
		if (currentIndex > 0) {
			currentSubValueName = numberFields[currentIndex - 1].name;
			return true;
		} else return false;
	}

	onMount(() => {
		const numberFieldNames: string[] = [];
		fieldArea.querySelectorAll('[data-fancy-input-number-field]').forEach((e) => {
			const name = e.getAttribute('data-value-name');
			if (!name) {
				console.warn('FancyInputFieldArea: Found a FancyInputNumberField without a valueName', e);
				return;
			}
			if (numberFieldNames.includes(name)) {
				console.warn(
					`FancyInputFieldArea: Found a FancyInputNumberField with a duplicate valueName "${name}"`,
					e
				);
				return;
			}
			numberFieldNames.push(name);
		});
		numberFields.sort(
			(a, b) => numberFieldNames.indexOf(a.name) - numberFieldNames.indexOf(b.name)
		);

		const documentClickhandler = (e: PointerEvent) => {
			if (fieldArea.contains(e.target as Node)) {
				if (bigState === 'drag') return;
				if ((e.target as HTMLElement).closest('[data-fancy-input-field]')) {
					const fieldElement = (e.target as HTMLElement).closest(
						'[data-fancy-input-field]'
					) as HTMLElement;
					const valueName = fieldElement.dataset.valueName;
					if (valueName) {
						bigState = 'focus';
						currentSubValueName = valueName;
					}
				}
				// console.log(e.target);
			} else {
				bigState = 'display';
				currentSubValueName = null;
			}
		};
		document.addEventListener('click', documentClickhandler, { capture: true });

		fieldArea.addEventListener('mousedown', (e) => {
			const fieldElement = (e.target as HTMLElement).closest('[data-fancy-input-field]');
			const valueName = fieldElement?.getAttribute('data-value-name');
			const field = numberFields.find((f) => f.name === valueName);
			if (!fieldElement || !valueName) return;
			bigState = 'possibledrag';
			let lastDragPos = { x: e.screenX, y: e.screenY };
			function moveHandler(e: MouseEvent) {
				if (Math.abs(e.screenY - lastDragPos.y) > field!.dragDistance) {
					bigState = 'drag';
					currentSubValueName = valueName as string;
					field!.fieldState = 'drag';
					(e.screenY < lastDragPos.y ? field?.actions.increment : field?.actions.decrement)?.(e);
					lastDragPos = { x: e.screenX, y: e.screenY };
				}
			}
			window.addEventListener('mousemove', moveHandler);
			window.addEventListener(
				'mouseup',
				(e) => {
					window.removeEventListener('mousemove', moveHandler);
				},
				{ once: true }
			);
		});

		let isShiftTabbing = false;
		const keydownHandler = (event: KeyboardEvent) => {
			if (event.key === 'Tab') isShiftTabbing = event.shiftKey;
		};
		window.addEventListener('keydown', keydownHandler);

		fieldArea.addEventListener('focus', (e) => {
			if (bigState === 'focus') return;
			setTimeout(() => {
				if (!fieldArea.matches(':focus-visible')) return;
				bigState = 'focus';
				if (isShiftTabbing) currentSubValueName = numberFields[numberFields.length - 1].name;
				else currentSubValueName = numberFields[0].name;
			}, 0);
		});

		fieldArea.addEventListener('blur', (e) => {
			bigState = 'display';
			currentSubValueName = null;
		});

		fieldArea.addEventListener('keydown', (e) => {
			if (!currentSubValue) return;
			if (e.key === 'ArrowUp') {
				currentSubValue.actions.increment(e);
				e.preventDefault();
			} else if (e.key === 'ArrowDown') {
				currentSubValue.actions.decrement(e);
				e.preventDefault();
			} else if (e.key === 'ArrowRight' && bigState === 'focus') {
				if (nextField()) e.preventDefault();
			} else if (e.key === 'ArrowLeft' && bigState === 'focus') {
				if (prevField()) e.preventDefault();
			} else if (e.key === 'Tab' && bigState === 'focus') {
				if (e.shiftKey) {
					if (prevField()) e.preventDefault();
				} else {
					if (nextField()) e.preventDefault();
				}
			} else if (currentSubValue.fieldType === 'number') {
				const now = performance.now();
				if (now - lastKeystrokeTime > keystrokeTime) keystrokeBuffer = '';
				lastKeystrokeTime = now;
				currentSubValue.nextStrings.forEach((nextString) => {
					if (currentSubValue.caseSensitiveNextStrings) {
						if ((keystrokeBuffer + e.key).endsWith(nextString)) {
							if (nextField()) e.preventDefault();
						}
					} else {
						if ((keystrokeBuffer + e.key).toLowerCase().endsWith(nextString.toLowerCase())) {
							if (nextField()) e.preventDefault();
						}
					}
				});
				if (typeof currentSubValue.stringify === 'object') {
					let validInputs = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
					if (
						(currentSubValue.stringify.fractionDigits === undefined ||
							currentSubValue.stringify.fractionDigits > 0) &&
						!keystrokeBuffer.includes('.')
					)
						validInputs.push('.');
					if (currentSubValue.min < 0 && !keystrokeBuffer.includes('-')) validInputs.push('-');
					// TODO: invalid input, then valid input <1000ms later (i.e. 7212) doesn't work
					if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
						if (validInputs.includes(e.key)) {
							e.preventDefault();
							keystrokeBuffer += e.key;
							const newValue = parseFloat(keystrokeBuffer);
							if (currentSubValue.nextFn(keystrokeBuffer, currentSubValue)) {
								nextField();
							} else {
								if (!isNaN(newValue) && currentSubValue.isValid(newValue)) {
									currentSubValue.actions.setValue(newValue);
								}
								if (
									!validInputs.some((input) =>
										currentSubValue.isValid(parseFloat(keystrokeBuffer + input))
									)
								) {
									nextField();
									// TODO: '01' on TimeInput should do nextField
								}
							}
						}
					}
				} else {
					if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
						e.preventDefault();
						keystrokeBuffer += e.key;
						if (currentSubValue.nextFn(keystrokeBuffer, currentSubValue)) {
							nextField();
						} else {
							const newValue = currentSubValue.destringify!(keystrokeBuffer);
							if (newValue !== null) currentSubValue.actions.setValue(newValue);
						}
					}
				}
			}
		});

		return () => {
			document.removeEventListener('click', documentClickhandler, { capture: true });
			document.removeEventListener('keydown', keydownHandler);
		};
	});
</script>

<span
	data-fancy-input-field-area
	data-subslot
	class={cn(
		'fancy-input-field-area fancy-input-item border-input focus-ring flex grow flex-row items-center justify-end border px-2 in-data-[fancy-input-size=lg]:px-3 in-data-[fancy-input-size=sm]:px-1.5 in-data-[fancy-input-size=xs]:px-1',
		className
	)}
	tabindex="0"
	role="spinbutton"
	bind:this={fieldArea}
>
	{@render children()}
</span>
