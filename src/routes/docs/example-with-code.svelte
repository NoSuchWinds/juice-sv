<script lang="ts">
	import type { Snippet } from 'svelte';
	import ExampleArea from './example-area.svelte';

	let { children, code }: { children: Snippet; code: string } = $props();
</script>

<div class="flex flex-col">
	<ExampleArea class="rounded-b-none">
		{@render children()}
	</ExampleArea>
	<pre class="mt-0 max-h-72 overflow-scroll rounded-t-none">{code}</pre>
</div>
