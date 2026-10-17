<script lang="ts">
	import { Button, Tooltip } from '$lib/index.js';
	import { Heart } from '@lucide/svelte';
	import ExampleWithCode from '../../example-with-code.svelte';

	const ex1 =
		`<script lang="ts">
  import { Button } from "@nosuchwinds/unidentified-sv";
<` +
		`/script>

<Button variant="secondary">
  Button
</Button>`;

	const ex2 = `<div class="flex flex-col gap-4 md:flex-row">
  <Button variant="default">Default</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="destructive">Destructive</Button>
</div>`;

	const ex3 = `<div class="flex flex-col gap-4 md:flex-row">
  <div class="flex flex-row gap-1">
    <Button variant="secondary" size="xs">Extra small</Button>
    <Button variant="secondary" size="icon-xs"><Heart /></Button>
  </div>
  <div class="flex flex-row gap-1">
    <Button variant="secondary" size="sm">Small</Button>
    <Button variant="secondary" size="icon-sm"><Heart /></Button>
  </div>
  <div class="flex flex-row gap-1">
    <Button variant="secondary" size="default">Default</Button>
    <Button variant="secondary" size="icon"><Heart /></Button>
  </div>
  <div class="flex flex-row gap-1">
    <Button variant="secondary" size="lg">Large</Button>
    <Button variant="secondary" size="icon-lg"><Heart /></Button>
  </div>
</div>`;

	const ex4 = `<div class="flex gap-4">
  <Button variant="secondary" onclick={() => {}}>Action</Button>
  <Button variant="secondary" href="https://mozilla.org/" target="_blank">Link</Button>
</div>`;

	const ex5 =
		`<script lang="ts">
  import { Button, Tooltip } from "@nosuchwinds/unidentified-sv";
<` +
		`/script>

<Tooltip.Root>
  <Tooltip.Trigger class={Button.variants({ variant: 'secondary' })}>
    Button
  </Tooltip.Trigger>
  <Tooltip.Content>Tooltip content</Tooltip.Content>
</Tooltip.Root>`;
</script>

<h1>Button</h1>

<ExampleWithCode code={ex1}>
	<Button variant="secondary">Button</Button>
</ExampleWithCode>

<h2>Five variants</h2>

<p>
	Set using the <code>variant</code> prop.
</p>
<ul>
	<li><code>default</code> is for highlighted or primary actions.</li>
	<li><code>secondary</code> should be used for the majority of buttons.</li>
	<li><code>ghost</code> is subtler.</li>
	<li>
		<code>outline</code> is generally discouraged to distinguish between buttons and other
		components, like
		<a href="/docs/components/buttons-select-many"><code>ButtonsSelectMany</code></a>.
	</li>
	<li><code>destructive</code> is for destructive actions.</li>
</ul>

<ExampleWithCode code={ex2}>
	<div class="flex flex-col gap-4 md:flex-row">
		<Button variant="default">Default</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="ghost">Ghost</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="destructive">Destructive</Button>
	</div>
</ExampleWithCode>

<h2>Four sizes</h2>

<p>
	Set using the <code>size</code> prop. <code>xs</code>, <code>sm</code>, <code>default</code>, and
	<code>lg</code>; and the corresponding <code>icon-xs</code>, <code>icon-sm</code>,
	<code>icon</code>, and <code>icon-lg</code>.
</p>

<ExampleWithCode code={ex3}>
	<div class="flex flex-col gap-4 md:flex-row">
		<div class="flex flex-row gap-1">
			<Button variant="secondary" size="xs">Extra small</Button>
			<Button variant="secondary" size="icon-xs"><Heart /></Button>
		</div>
		<div class="flex flex-row gap-1">
			<Button variant="secondary" size="sm">Small</Button>
			<Button variant="secondary" size="icon-sm"><Heart /></Button>
		</div>
		<div class="flex flex-row gap-1">
			<Button variant="secondary" size="default">Default</Button>
			<Button variant="secondary" size="icon"><Heart /></Button>
		</div>
		<div class="flex flex-row gap-1">
			<Button variant="secondary" size="lg">Large</Button>
			<Button variant="secondary" size="icon-lg"><Heart /></Button>
		</div>
	</div>
</ExampleWithCode>

<h2>Works as <code>button</code> or <code>a</code></h2>

<ExampleWithCode code={ex4}>
	<div class="not-prose flex gap-4">
		<Button variant="secondary" onclick={() => {}}>Action</Button>
		<Button variant="secondary" href="https://mozilla.org/" target="_blank">Link</Button>
	</div>
</ExampleWithCode>

<h2>For use with <code>Tooltip</code></h2>

<ExampleWithCode code={ex5}>
	<Tooltip.Root>
		<Tooltip.Trigger class={Button.variants({ variant: 'secondary' })}>Button</Tooltip.Trigger>
		<Tooltip.Content>Tooltip content</Tooltip.Content>
	</Tooltip.Root>
</ExampleWithCode>
