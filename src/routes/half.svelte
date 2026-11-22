<script lang="ts">
	import {
		ButtonOld,
		Button,
		ButtonGroup,
		ButtonsSelectMany,
		ButtonsSelectOne,
		ButtonsSelectOneOrZero,
		DropdownMenu,
		Label,
		Checkbox,
		Tabs,
		Card,
		Dialog,
		TableDownloadWidget,
		Input,
		Select,
		SingleSelect,
		Tooltip,
		NumberInput,
		NumberInputOld,
		// MathField,
		// MathNumberSwitch,
		FancyInput,
		ClockWidget,
		TimeInput,
		RadioGroup,
		Popover,
		getResizeObserver
	} from '$lib/index.js';

	import { convertLatexToMarkup, convertLatexToMathMl } from 'mathlive';

	import { Trash2, X, TreePine, ChevronDown, Tally5 } from '@lucide/svelte';
	import { tableForDownload } from '$lib/data.js';
	import { onMount } from 'svelte';

	let showBookmarks = $state(true);
	let showFullURLs = $state(false);
	let selectedPerson = $state('pedro');

	const numbers = [
		{ label: 'One', value: 'one' },
		{ label: 'Two', value: 'two' },
		{ label: 'Three', value: 'three' },
		{ label: 'Four', value: 'four' },
		{ label: 'Five', value: 'five' },
		{ label: 'Six', value: 'six' },
		{ label: 'Seven', value: 'seven', disabled: true }
	];
	let selectedNumber = $state(numbers[0].value);

	let mathFieldValue = $state('2^{\\frac{1}{12}}');

	let timeWidgetTime: Temporal.PlainTime = $state(new Temporal.PlainTime(2, 23));
	// $inspect(timeWidgetTime);
	// onMount(() => {
	// 	setTimeout(() => {
	// 		timeWidgetTime = new Temporal.PlainTime(4, 59);
	// 	}, 2000);
	// });

	let clockWidgetTime: ClockWidget.Props = $state({
		includeSeconds: true,
		clockType: '12hour',
		hours: 4,
		minutes: 59,
		seconds: 55,
		period: 'am'
	});
	let faceSize: number = $state(192);

	const resize = getResizeObserver();
	let resizeObserverDemoBox: HTMLDivElement;
	let resizeObserverDemoBoxWidth: number = $state(NaN);
	onMount(() => {
		resize.observe(resizeObserverDemoBox, (entry) => {
			resizeObserverDemoBoxWidth = entry.borderBoxSize[0].inlineSize;
		});
	});

	let oneChecked = $state(false);
	let twoChecked = $state(false);
	let threeChecked = $state(true);
	let fourChecked = $state(false);
	let fiveChecked = $state(false);

	let selectedNumber2: string = $state('four');
	let selectedNumber3: string | null = $state('four');

	let number1 = $state(3);
</script>

<div class="bg-background text-foreground p-2 pb-[100vh]">
	<h1 class="mb-4 text-3xl font-bold">Components</h1>

	<section>
		<h2>ButtonOld</h2>

		<div class="flex flex-col gap-2">
			<div>
				Small:
				<ButtonOld size="sm" variant="default">Primary</ButtonOld>
				<ButtonOld size="sm" variant="secondary">Secondary</ButtonOld>
				<ButtonOld size="sm" variant="destructive">Destructive</ButtonOld>
				<ButtonOld size="sm" variant="ghost">Ghost</ButtonOld>
				<ButtonOld size="sm" variant="outline">Outline</ButtonOld>
			</div>
			<div>
				Default:
				<ButtonOld size="default" variant="default">Primary</ButtonOld>
				<ButtonOld size="default" variant="secondary">Secondary</ButtonOld>
				<ButtonOld size="default" variant="destructive">Destructive</ButtonOld>
				<ButtonOld size="default" variant="ghost">Ghost</ButtonOld>
				<ButtonOld size="default" variant="outline">Outline</ButtonOld>
			</div>
			<div>
				Large:
				<ButtonOld size="lg" variant="default">Primary</ButtonOld>
				<ButtonOld size="lg" variant="secondary">Secondary</ButtonOld>
				<ButtonOld size="lg" variant="destructive">Destructive</ButtonOld>
				<ButtonOld size="lg" variant="ghost">Ghost</ButtonOld>
				<ButtonOld size="lg" variant="outline">Outline</ButtonOld>
			</div>
			<div>
				Icon:
				<ButtonOld size="icon" variant="default"><X /></ButtonOld>
				<ButtonOld size="icon" variant="secondary"><X /></ButtonOld>
				<ButtonOld size="icon" variant="destructive"><X /></ButtonOld>
				<ButtonOld size="icon" variant="ghost"><X /></ButtonOld>
				<ButtonOld size="icon" variant="outline"><X /></ButtonOld>
			</div>
			<div>
				Disabled:
				<ButtonOld disabled size="default" variant="default">Primary</ButtonOld>
				<ButtonOld disabled size="default" variant="secondary">Secondary</ButtonOld>
				<ButtonOld disabled size="default" variant="destructive">Destructive</ButtonOld>
				<ButtonOld disabled size="default" variant="ghost">Ghost</ButtonOld>
				<ButtonOld disabled size="default" variant="outline">Outline</ButtonOld>
			</div>
		</div>
	</section>

	<section class="">
		<h2>Button</h2>

		<div class="flex flex-col gap-2">
			<div>
				Extra small:
				<Button size="xs" variant="default">Primary</Button>
				<Button size="xs" variant="secondary">Secondary</Button>
				<Button size="xs" variant="destructive">Destructive</Button>
				<Button size="xs" variant="ghost">Ghost</Button>
				<Button size="xs" variant="outline">Outline</Button>
				<Button size="icon-xs" variant="outline"><X /></Button>
			</div>
			<div>
				Small:
				<Button size="sm" variant="default">Primary</Button>
				<Button size="sm" variant="secondary">Secondary</Button>
				<Button size="sm" variant="destructive">Destructive</Button>
				<Button size="sm" variant="ghost">Ghost</Button>
				<Button size="sm" variant="outline">Outline</Button>
				<Button size="icon-sm" variant="outline"><X /></Button>
			</div>
			<div>
				Default:
				<Button size="default" variant="default">Primary</Button>
				<Button size="default" variant="secondary">Secondary</Button>
				<Button size="default" variant="destructive">Destructive</Button>
				<Button size="default" variant="ghost">Ghost</Button>
				<Button size="default" variant="outline">Outline</Button>
				<Button size="icon" variant="outline">X</Button>
			</div>
			<div>
				Large:
				<Button size="lg" variant="default">Primary</Button>
				<Button size="lg" variant="secondary">Secondary</Button>
				<Button size="lg" variant="destructive">Destructive</Button>
				<Button size="lg" variant="ghost">Ghost</Button>
				<Button size="lg" variant="outline">Outline</Button>
				<Button size="icon-lg" variant="outline"><X /></Button>
			</div>
			<div>
				Icon:
				<Button size="icon" variant="default"><X /></Button>
				<Button size="icon" variant="secondary"><X /></Button>
				<Button size="icon" variant="destructive"><X /></Button>
				<Button size="icon" variant="ghost"><X /></Button>
				<Button size="icon" variant="outline"><X /></Button>
			</div>
			<div>
				Disabled:
				<Button disabled size="default" variant="default">Primary</Button>
				<Button disabled size="default" variant="secondary">Secondary</Button>
				<Button disabled size="default" variant="destructive">Destructive</Button>
				<Button disabled size="default" variant="ghost">Ghost</Button>
				<Button disabled size="default" variant="outline">Outline</Button>
			</div>
			<div class="flex flex-row items-stretch">
				<div class="bg-secondary flex flex-col items-center gap-2 px-4 py-2">
					<ButtonOld size="default" variant="destructive">Hello</ButtonOld>
					<Button size="default" variant="destructive">Hello</Button>
				</div>
				<div class="flex flex-col items-center gap-2 bg-gray-200 px-4 py-2">
					<ButtonOld size="default" variant="destructive">Hello</ButtonOld>
					<Button size="default" variant="destructive">Hello</Button>
				</div>
				<div class="flex flex-col items-center gap-2 bg-gray-300 px-4 py-2">
					<ButtonOld size="default" variant="destructive">Hello</ButtonOld>
					<Button size="default" variant="destructive">Hello</Button>
				</div>
				<div class="flex flex-col items-center gap-2 bg-slate-300 px-4 py-2">
					<ButtonOld size="default" variant="destructive">Hello</ButtonOld>
					<Button size="default" variant="destructive">Hello</Button>
				</div>
				<div class="flex flex-col items-center gap-2 bg-gray-700 px-4 py-2">
					<ButtonOld size="default" variant="destructive">Hello</ButtonOld>
					<Button size="default" variant="destructive">Hello</Button>
				</div>
				<div class="flex flex-col items-center gap-2 bg-black px-4 py-2">
					<ButtonOld size="default" variant="destructive">Hello</ButtonOld>
					<Button size="default" variant="destructive">Hello</Button>
				</div>
			</div>
		</div>
	</section>

	<section>
		<h2>ButtonGroup</h2>

		<ButtonGroup.Root class="mb-2">
			<Button variant="outline" size="default">One</Button>
			<Button variant="outline" size="default">Two</Button>
			<Button variant="outline" size="default">Three</Button>
		</ButtonGroup.Root>

		<ButtonGroup.Root class="mb-2">
			<Button size="icon" variant="secondary"><Trash2 /></Button>
			<Button size="icon" variant="secondary"><Trash2 /></Button>
			<Button size="icon" variant="secondary"><Trash2 /></Button>
		</ButtonGroup.Root>

		<ButtonGroup.Root class="mb-2">
			<Button variant="outline" size="default">One</Button>
			<Button variant="destructive" size="default">Two</Button>
			<Button variant="outline" size="default">Three</Button>
			<Button variant="secondary" size="default">Four</Button>
			<Button variant="secondary" size="default">Five</Button>
			<Button variant="default" size="default">Six</Button>
			<Button variant="default" size="default">Seven</Button>
			<Button variant="outline" size="default">Eight</Button>
		</ButtonGroup.Root>

		<h3>With tooltip</h3>

		<ButtonGroup.Root>
			<Tooltip.Root>
				<Tooltip.Trigger class={Button.variants({ variant: 'outline', size: 'icon' })}>
					1
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>One</p>
				</Tooltip.Content>
			</Tooltip.Root>
			<Tooltip.Root>
				<Tooltip.Trigger class={Button.variants({ variant: 'outline', size: 'icon' })}>
					2
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>Two</p>
				</Tooltip.Content>
			</Tooltip.Root>
			<Tooltip.Root>
				<Tooltip.Trigger class={Button.variants({ variant: 'outline', size: 'icon' })}>
					3
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>Three</p>
				</Tooltip.Content>
			</Tooltip.Root>
		</ButtonGroup.Root>

		<h3>Vertical</h3>
		<ButtonGroup.Root orientation="vertical">
			<Button variant="secondary">Button</Button>
			<Button variant="secondary">Button 2</Button>
			<NumberInput bind:value={number1} min={1} max={5} />
			<TimeInput bind:value={timeWidgetTime} />
		</ButtonGroup.Root>
	</section>

	<section>
		<h2>DropdownMenu</h2>

		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<ButtonOld {...props}>Open menu</ButtonOld>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content>
				<DropdownMenu.Group>
					<DropdownMenu.Item inset>
						Back
						<DropdownMenu.Shortcut>⌘[</DropdownMenu.Shortcut>
					</DropdownMenu.Item>
					<DropdownMenu.Item inset disabled>
						Forward
						<DropdownMenu.Shortcut>⌘]</DropdownMenu.Shortcut>
					</DropdownMenu.Item>
					<DropdownMenu.Item inset>
						Reload
						<DropdownMenu.Shortcut>⌘R</DropdownMenu.Shortcut>
					</DropdownMenu.Item>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger inset>More Tools</DropdownMenu.SubTrigger>
						<DropdownMenu.SubContent>
							<DropdownMenu.Group>
								<DropdownMenu.Item>Save Page…</DropdownMenu.Item>
								<DropdownMenu.Item>Create Shortcut…</DropdownMenu.Item>
								<DropdownMenu.Item>Name Window…</DropdownMenu.Item>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item>Developer Tools</DropdownMenu.Item>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item variant="destructive">Delete</DropdownMenu.Item>
							</DropdownMenu.Group>
						</DropdownMenu.SubContent>
					</DropdownMenu.Sub>
				</DropdownMenu.Group>
				<DropdownMenu.Separator />
				<DropdownMenu.Group>
					<DropdownMenu.CheckboxItem bind:checked={showBookmarks}
						>Show Bookmarks</DropdownMenu.CheckboxItem
					>
					<DropdownMenu.CheckboxItem bind:checked={showFullURLs}
						>Show Full URLs</DropdownMenu.CheckboxItem
					>
				</DropdownMenu.Group>
				<DropdownMenu.Separator />
				<DropdownMenu.Group>
					<DropdownMenu.Label inset>People</DropdownMenu.Label>
					<DropdownMenu.RadioGroup bind:value={selectedPerson}>
						<DropdownMenu.RadioItem value="pedro">Pedro Duarte</DropdownMenu.RadioItem>
						<DropdownMenu.RadioItem value="colm">Colm Tuite</DropdownMenu.RadioItem>
					</DropdownMenu.RadioGroup>
				</DropdownMenu.Group>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</section>

	<section>
		<h2>Checkbox</h2>

		<div class="flex items-center gap-2">
			<Checkbox id="demo-checkbox" />
			<Label for="demo-checkbox">Check me!</Label>
		</div>
	</section>

	<section>
		<h2>Tabs</h2>

		<Tabs.Root value="one">
			<Tabs.List>
				<Tabs.Trigger value="one">Tab one</Tabs.Trigger>
				<Tabs.Trigger value="two">Tab two</Tabs.Trigger>
				<Tabs.Trigger value="three">Tab three</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="one">Tab one content</Tabs.Content>
			<Tabs.Content value="two">Tab two content</Tabs.Content>
			<Tabs.Content value="three">Tab three content</Tabs.Content>
		</Tabs.Root>
	</section>

	<section>
		<h2>Card</h2>

		<Card.Root class="w-full max-w-sm">
			<Card.Header>
				<h3 class="font-bold">Card header!</h3>
			</Card.Header>
			<Card.Content>Card content card content card card card content content content.</Card.Content>
			<Card.Footer>
				<ButtonOld>Footer button</ButtonOld>
			</Card.Footer>
		</Card.Root>
	</section>

	<section>
		<h2>Dialog</h2>

		<Dialog.Root>
			<Dialog.Trigger>
				{#snippet child({ props })}
					<ButtonOld {...props}>Open dialog</ButtonOld>
				{/snippet}
			</Dialog.Trigger>
			<Dialog.Content>
				<Dialog.Header>
					<Dialog.Title>Modal dialog!</Dialog.Title>
					<Dialog.Description>Not to be confused with dialogue.</Dialog.Description>
				</Dialog.Header>
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque doloribus in quasi vero. Porro
				suscipit optio laudantium repellendus iusto earum recusandae minima maxime obcaecati, id modi
				consequatur harum deserunt eligendi!
				<Dialog.Footer>
					<Dialog.Close>Close</Dialog.Close>
				</Dialog.Footer>
			</Dialog.Content>
		</Dialog.Root>
	</section>

	<section>
		<h2>TableDownloadWidget</h2>

		<TableDownloadWidget file={tableForDownload} />
	</section>

	<section>
		<h2>Input</h2>
		<!-- TODO -->
		<Input type="month" />
	</section>

	<section>
		<h2>SingleSelect</h2>

		<SingleSelect options={numbers} bind:value={selectedNumber} />
		<SingleSelect options={numbers} bind:value={selectedNumber} size="sm" />
	</section>

	<section>
		<h2>Tooltip</h2>

		<Tooltip.Root>
			<Tooltip.Trigger>Hover</Tooltip.Trigger>
			<Tooltip.Content>I'm a tooltip!</Tooltip.Content>
		</Tooltip.Root>
	</section>

	<section>
		<h2>NumberInputOld</h2>

		<div class="flex flex-col items-start gap-1">
			<NumberInputOld
				min={0}
				value={25}
				max={100}
				step={1}
				altstep={0.1}
				shiftstep={10}
				precision={0.01}
				hideTooltip={true}
			/>
		</div>
	</section>

	<section>
		<h2>NumberInput</h2>

		<div class="flex flex-col items-start gap-1">
			<NumberInput
				min={0}
				value={25}
				max={200}
				step={1}
				altStep={0.1}
				shiftStep={10}
				stringify={{ fractionDigits: 2 }}
			/>
		</div>
	</section>

	<!-- <section>
		<h2>MathField</h2>

		<MathField bind:value={mathFieldValue} />

		<p>{mathFieldValue}</p>

		<div class="flex flex-row gap-4">
			<div>
				{@html convertLatexToMarkup(mathFieldValue)}
			</div>
			<math display="block">
				{@html convertLatexToMathMl(mathFieldValue)}
			</math>
			<math display="inline">
				{@html convertLatexToMathMl(mathFieldValue)}
			</math>
		</div>

		<Button
			size="sm"
			variant="secondary"
			onclick={() => {
				mathFieldValue = '12';
			}}>Reset</Button
		>
	</section>

	<section>
		<h2>MathNumberSwitch</h2>

		<MathNumberSwitch
			min={0}
			max={10}
			value={3}
			digitValue={3}
			mathValue="\frac{'{1+\\sqrt{5}}'}{'{2}'}"
		/>
	</section> -->

	<section>
		<h2>FancyInput</h2>

		<!-- <FancyInput.Root>
			<FancyInput.Button border="r" ariaHide={true}>Hi</FancyInput.Button>
			<FancyInput.ContentArea class="gap-0.5">
				<FancyInput.NumberField value={10} min={0} max={24} wholeDigits={2} />
				:
				<FancyInput.NumberField value={28} min={0} max={60} wholeDigits={2} />
			</FancyInput.ContentArea>
			<FancyInput.UpDown border="l" />
			<FancyInput.Button
        border="l"
        ariaHide={false}
        class="bg-destructive hover:bg-destructive/75 text-white"
      >
        <Trash2 size={16} />
      </FancyInput.Button>
		</FancyInput.Root> -->
	</section>

	<section>
		<h2>TimeInput</h2>

		<TimeInput bind:value={timeWidgetTime} />
		<br />

		<input type="time" name="" id="" />

		<br />

		<Input type="time" />
	</section>

	<section>
		<h2>ClockWidget</h2>

		<input type="range" bind:value={faceSize} min={0} max={360} />
		<ClockWidget {...clockWidgetTime} faceSize="{faceSize}px" />
	</section>

	<section>
		<Input type="file" />
	</section>

	<section>
		<h2>Radio Group</h2>
		<RadioGroup.Root bind:value={selectedPerson}>
			<div class="flex flex-row items-center gap-2">
				<RadioGroup.Item value="pedro" id="pedro" />
				<Label for="pedro">Pedro Duarte</Label>
			</div>
			<div class="flex flex-row items-center gap-2">
				<RadioGroup.Item value="colm" id="colm" />
				<Label for="colm">Colm Tuite</Label>
			</div>
		</RadioGroup.Root>
	</section>

	<section>
		<h2>Popover</h2>
		<Popover>
			<Popover.Trigger>Hello</Popover.Trigger>
			<Popover.Content>World</Popover.Content>
		</Popover>
	</section>

	<section>
		<h2>Sizes</h2>
		<div class="flex flex-col gap-2">
			{#each ['xs', 'sm', 'default', 'lg'] as const as size}
				<div class="flex w-max flex-row items-center gap-2">
					<h3 class="w-16 text-right text-lg font-bold">{size}</h3>
					<Button {size} variant="secondary">Button</Button>
					<Button
						size={size === 'xs'
							? 'icon-xs'
							: size === 'sm'
								? 'icon-sm'
								: size === 'lg'
									? 'icon-lg'
									: 'icon'}
						variant="secondary"><Trash2 /></Button
					>
					<Button {size} variant="outline">Button</Button>
					<Select.Root type="single">
						<Select.Trigger {size}>Select</Select.Trigger>
						<Select.Content>
							{#each numbers as { label, value, disabled }}
								<Select.Item {value} {disabled}>{label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
					<Input {size} type="text" placeholder="Input" class="w-20" />
					<TimeInput {size} bind:value={timeWidgetTime} />
					<ButtonGroup.Root>
						<Button
							size={size === 'xs'
								? 'icon-xs'
								: size === 'sm'
									? 'icon-sm'
									: size === 'lg'
										? 'icon-lg'
										: 'icon'}
							variant="secondary"><Trash2 /></Button
						>
						<Button {size} variant="secondary">Button</Button>
						<Input {size} class="w-15" placeholder="Input" />
					</ButtonGroup.Root>
					<ButtonGroup.Root>
						<Button {size} variant="outline">Group</Button>
						<Button
							size={size === 'xs'
								? 'icon-xs'
								: size === 'sm'
									? 'icon-sm'
									: size === 'lg'
										? 'icon-lg'
										: 'icon'}
							variant="outline"><Trash2 /></Button
						>
						<Select.Root type="single">
							<Select.Trigger {size}>Select</Select.Trigger>
							<Select.Content>
								{#each numbers as { label, value, disabled }}
									<Select.Item {value} {disabled}>{label}</Select.Item>
								{/each}
							</Select.Content>
						</Select.Root>
						<Input {size} type="text" placeholder="Input" class="w-20" />
						<TimeInput {size} bind:value={timeWidgetTime} />
					</ButtonGroup.Root>
				</div>
			{/each}
		</div>
	</section>

	<section>
		<h2>FancyInput in ButtonGroup</h2>

		<ButtonGroup.Root>
			<TimeInput value={timeWidgetTime} />
			<TimeInput value={timeWidgetTime} />
			<TimeInput value={timeWidgetTime} />
		</ButtonGroup.Root>
	</section>

	<section>
		<h2>SharedResizeObserver</h2>

		<div class="w-[20vw] border bg-amber-100 p-4" bind:this={resizeObserverDemoBox}>
			<p class="mb-2 text-sm">Resize the window to see the value update.</p>
			<p class="">
				20vw =
				<span class="font-bold">
					{resizeObserverDemoBoxWidth.toFixed(2)}px
				</span>
			</p>
		</div>
	</section>

	<section>
		<h2>ButtonGroup semantic styles</h2>

		<div class="mb-4 flex flex-row items-center gap-4">
			ButtonsSelectMany
			<ButtonsSelectMany.Root>
				<ButtonsSelectMany.Item bind:checked={oneChecked}>One</ButtonsSelectMany.Item>
				<ButtonsSelectMany.Item bind:checked={twoChecked}>Two</ButtonsSelectMany.Item>
				<ButtonsSelectMany.Item
					bind:checked={threeChecked}
					size="icon"
					tooltipContent="Tree, like three :)"><TreePine /></ButtonsSelectMany.Item
				>
				<ButtonsSelectMany.Item bind:checked={fourChecked}>
					Four
					{#snippet tooltipContent()}
						<math>
							<mn>2</mn>
							<mo>+</mo>
							<mn>2</mn>
						</math>
					{/snippet}
				</ButtonsSelectMany.Item>
				<ButtonsSelectMany.Item bind:checked={fiveChecked} size="icon"
					><Tally5 /></ButtonsSelectMany.Item
				>
			</ButtonsSelectMany.Root>
		</div>

		<div class="mb-4 flex flex-row items-center gap-4">
			ButtonsSelectOne
			<ButtonsSelectOne.Root bind:value={selectedNumber2}>
				<ButtonsSelectOne.Item value="one">One</ButtonsSelectOne.Item>
				<ButtonsSelectOne.Item value="two">Two</ButtonsSelectOne.Item>
				<ButtonsSelectOne.Item value="three" size="icon" tooltipContent="Tree, like three :)"
					><TreePine /></ButtonsSelectOne.Item
				>
				<ButtonsSelectOne.Item value="four">
					Four
					{#snippet tooltipContent()}
						<math>
							<mn>2</mn>
							<mo>+</mo>
							<mn>2</mn>
						</math>
					{/snippet}
				</ButtonsSelectOne.Item>
				<ButtonsSelectOne.Item value="five" size="icon"><Tally5 /></ButtonsSelectOne.Item>
			</ButtonsSelectOne.Root>
		</div>

		<div class="mb-4 flex flex-row items-center gap-4">
			ButtonsSelectOneOrZero
			<ButtonsSelectOneOrZero.Root bind:value={selectedNumber3}>
				<ButtonsSelectOneOrZero.Item value="one">One</ButtonsSelectOneOrZero.Item>
				<ButtonsSelectOneOrZero.Item value="two">Two</ButtonsSelectOneOrZero.Item>
				<ButtonsSelectOneOrZero.Item value="three" size="icon" tooltipContent="Tree, like three :)"
					><TreePine /></ButtonsSelectOneOrZero.Item
				>
				<ButtonsSelectOneOrZero.Item value="four">
					Four
					{#snippet tooltipContent()}
						<math>
							<mn>2</mn>
							<mo>+</mo>
							<mn>2</mn>
						</math>
					{/snippet}
				</ButtonsSelectOneOrZero.Item>
				<ButtonsSelectOneOrZero.Item value="five" size="icon"
					><Tally5 /></ButtonsSelectOneOrZero.Item
				>
			</ButtonsSelectOneOrZero.Root>
		</div>

		<div class="mb-4 flex flex-row items-center gap-4">
			In ButtonGroup
			<ButtonGroup.Root>
				<Button variant="secondary" size="icon"><Trash2 /></Button>
				<Button variant="secondary">Action</Button>
				<ButtonsSelectOne.Root bind:value={selectedNumber2}>
					<ButtonsSelectOne.Item value="one">One</ButtonsSelectOne.Item>
					<ButtonsSelectOne.Item value="two">Two</ButtonsSelectOne.Item>
					<ButtonsSelectOne.Item value="three" size="icon" tooltipContent="Tree, like three :)"
						><TreePine /></ButtonsSelectOne.Item
					>
					<ButtonsSelectOne.Item value="four">
						Four
						{#snippet tooltipContent()}
							<math>
								<mn>2</mn>
								<mo>+</mo>
								<mn>2</mn>
							</math>
						{/snippet}
					</ButtonsSelectOne.Item>
					<ButtonsSelectOne.Item value="five" size="icon"><Tally5 /></ButtonsSelectOne.Item>
				</ButtonsSelectOne.Root>
				<Input class="w-30" placeholder="Input" />
				<ButtonsSelectMany.Root>
					<ButtonsSelectMany.Item bind:checked={oneChecked}>One</ButtonsSelectMany.Item>
					<ButtonsSelectMany.Item bind:checked={twoChecked}>Two</ButtonsSelectMany.Item>
					<ButtonsSelectMany.Item
						bind:checked={threeChecked}
						size="icon"
						tooltipContent="Tree, like three :)"><TreePine /></ButtonsSelectMany.Item
					>
				</ButtonsSelectMany.Root>
			</ButtonGroup.Root>
		</div>

		<div class="flex flex-row items-center gap-4">
			Vertical

			<ButtonsSelectMany.Root orientation="vertical">
				<ButtonsSelectMany.Item bind:checked={oneChecked}>One</ButtonsSelectMany.Item>
				<ButtonsSelectMany.Item bind:checked={twoChecked}>Two</ButtonsSelectMany.Item>
				<ButtonsSelectMany.Item bind:checked={threeChecked} tooltipContent="Tree, like three :)"
					><TreePine /></ButtonsSelectMany.Item
				>
				<ButtonsSelectMany.Item bind:checked={fourChecked}>
					Four
					{#snippet tooltipContent()}
						<math>
							<mn>2</mn>
							<mo>+</mo>
							<mn>2</mn>
						</math>
					{/snippet}
				</ButtonsSelectMany.Item>
				<ButtonsSelectMany.Item bind:checked={fiveChecked}><Tally5 /></ButtonsSelectMany.Item>
			</ButtonsSelectMany.Root>

			<ButtonsSelectOne.Root bind:value={selectedNumber2} orientation="vertical">
				<ButtonsSelectOne.Item value="one">One</ButtonsSelectOne.Item>
				<ButtonsSelectOne.Item value="two">Two</ButtonsSelectOne.Item>
				<ButtonsSelectOne.Item value="three" tooltipContent="Tree, like three :)"
					><TreePine /></ButtonsSelectOne.Item
				>
				<ButtonsSelectOne.Item value="four">
					Four
					{#snippet tooltipContent()}
						<math>
							<mn>2</mn>
							<mo>+</mo>
							<mn>2</mn>
						</math>
					{/snippet}
				</ButtonsSelectOne.Item>
				<ButtonsSelectOne.Item value="five"><Tally5 /></ButtonsSelectOne.Item>
			</ButtonsSelectOne.Root>

			<ButtonsSelectOneOrZero.Root bind:value={selectedNumber3} orientation="vertical">
				<ButtonsSelectOneOrZero.Item value="one">One</ButtonsSelectOneOrZero.Item>
				<ButtonsSelectOneOrZero.Item value="two">Two</ButtonsSelectOneOrZero.Item>
				<ButtonsSelectOneOrZero.Item value="three" tooltipContent="Tree, like three :)"
					><TreePine /></ButtonsSelectOneOrZero.Item
				>
				<ButtonsSelectOneOrZero.Item value="four">
					Four
					{#snippet tooltipContent()}
						<math>
							<mn>2</mn>
							<mo>+</mo>
							<mn>2</mn>
						</math>
					{/snippet}
				</ButtonsSelectOneOrZero.Item>
				<ButtonsSelectOneOrZero.Item value="five"><Tally5 /></ButtonsSelectOneOrZero.Item>
			</ButtonsSelectOneOrZero.Root>
		</div>
	</section>
</div>

<style>
	h2 {
		font-size: var(--text-xl);
		line-height: var(--tw-leading), var(--text-xl--line-height);
		font-weight: bold;
		margin-block-start: calc(var(--spacing) * 4);
		margin-block-end: calc(var(--spacing) * 2);
	}
</style>
