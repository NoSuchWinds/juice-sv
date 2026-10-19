<script lang="ts">
	import NumberInput from '$lib/components/ui/number-input/number-input.svelte';
	import { ButtonGroup, Button, Input } from '$lib/index.js';
	import { Heart } from '@lucide/svelte';
	import ExampleWithCode from '../../example-with-code.svelte';
	import ExampleArea from '../../example-area.svelte';
	import TimeInput from '$lib/components/ui/time-input/time-input.svelte';

	const ex1 =
		`<script lang="ts">
  import { ButtonGroup, Button, Input, NumberInput } from "@nosuchwinds/unidentified-sv";
  import { Heart } from "@nosuchwinds/unidentified-sv/icons";
<` +
		`/script>

<ButtonGroup.Root>
  <Button variant="secondary">Button</Button>
  <Input placeholder="Input" class="w-20" />
  <NumberInput value={5} min={0} max={10} />
</ButtonGroup.Root>`;

	const ex2 = `<div class="flex flex-col gap-4">
  <ButtonGroup.Root>
    <Button variant="secondary" size="xs">Extra small</Button>
    <Button variant="secondary" size="xs">ButtonGroup</Button>
    <Button variant="secondary" size="icon-xs"><Heart /></Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="secondary" size="sm">Small</Button>
    <Button variant="secondary" size="sm">ButtonGroup</Button>
    <Button variant="secondary" size="icon-sm"><Heart /></Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="secondary" size="default">Default</Button>
    <Button variant="secondary" size="default">ButtonGroup</Button>
    <Button variant="secondary" size="icon"><Heart /></Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="secondary" size="lg">Large</Button>
    <Button variant="secondary" size="lg">ButtonGroup</Button>
    <Button variant="secondary" size="icon-lg"><Heart /></Button>
  </ButtonGroup.Root>
</div>`;

	let ex3Num = $state(3);
	let ex3Time = $state(Temporal.PlainTime.from('12:57'));
	const ex3 = `<ButtonGroup.Root orientation="vertical">
	<Button variant="secondary">Button</Button>
	<Button variant="secondary">Button 2</Button>
	<NumberInput value={3} min={1} max={5} />
	<TimeInput value={Temporal.PlainTime.from('12:57')} />
</ButtonGroup.Root>`;
</script>

<h1>Button Group</h1>

<p>
	<code>ButtonGroup</code> is for visually grouping input components, including
	<a href="/docs/components/button"><code>Button</code></a>,
	<a href="/docs/components/input"><code>Input</code></a>,
	<a href="/docs/components/select"><code>Select</code></a>
	(and <a href="/docs/components/single-select"><code>SingleSelect</code></a>),
	<a href="/docs/components/fancy-input"><code>FancyInput</code></a>
	(including <a href="/docs/components/number-input"><code>NumberInput</code></a>
	and <a href="/docs/components/time-input"><code>TimeInput</code></a>),
	<a href="/docs/components/buttons-select-many"><code>ButtonsSelectMany</code></a>,
	<a href="/docs/components/buttons-select-one"><code>ButtonsSelectOne</code></a>, and
	<a href="/docs/components/buttons-select-one-or-zero"><code>ButtonsSelectOneOrZero</code></a>.
</p>

<ExampleWithCode code={ex1}>
	<ButtonGroup.Root>
		<Button variant="secondary">Button</Button>
		<Button variant="secondary" size="icon"><Heart /></Button>
		<Input placeholder="Input" class="w-20" />
		<NumberInput value={5} min={0} max={10} />
	</ButtonGroup.Root>
</ExampleWithCode>

<p>
	<code>ButtonGroup</code> automatically inserts a border between children that don't already have borders
	to visually distinguish them.
</p>

<ExampleArea>
	<ButtonGroup.Root>
		<Button variant="secondary">Button</Button>
		<Button variant="secondary">Button</Button>
		<Button variant="secondary">Button</Button>
	</ButtonGroup.Root>
</ExampleArea>

<h2>Size</h2>

<p>
	Adjust the <code>ButtonGroup</code>’s size by setting the <code>size</code> prop on its children.
</p>

<ExampleWithCode code={ex2}>
	<div class="flex flex-col gap-4">
		<ButtonGroup.Root>
			<Button variant="secondary" size="xs">Extra small</Button>
			<Button variant="secondary" size="xs">ButtonGroup</Button>
			<Button variant="secondary" size="icon-xs"><Heart /></Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="secondary" size="sm">Small</Button>
			<Button variant="secondary" size="sm">ButtonGroup</Button>
			<Button variant="secondary" size="icon-sm"><Heart /></Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="secondary" size="default">Default</Button>
			<Button variant="secondary" size="default">ButtonGroup</Button>
			<Button variant="secondary" size="icon"><Heart /></Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="secondary" size="lg">Large</Button>
			<Button variant="secondary" size="lg">ButtonGroup</Button>
			<Button variant="secondary" size="icon-lg"><Heart /></Button>
		</ButtonGroup.Root>
	</div>
</ExampleWithCode>

<h2>Orientation</h2>

<p>Set <code>orientation="vertical"</code> for a vertical <code>ButtonGroup</code>.</p>

<ExampleWithCode code={ex3}>
	<ButtonGroup.Root orientation="vertical">
		<Button variant="secondary">Button</Button>
		<Button variant="secondary">Button 2</Button>
		<NumberInput bind:value={ex3Num} min={1} max={5} />
		<TimeInput bind:value={ex3Time} />
	</ButtonGroup.Root>
</ExampleWithCode>
