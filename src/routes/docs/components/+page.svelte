<script lang="ts">
	import { components } from '../component-registry.ts';
</script>

<h1>Components</h1>

<div class="grid grid-cols-3 gap-1">
	{#each components as component}
		<a href="/docs/components/{component.id}" class="no-underline hover:underline"
			>{component.name}</a
		>
	{/each}
</div>
