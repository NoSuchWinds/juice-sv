<script lang="ts">
	import '$lib/theme.css';
	import { Tooltip, ResizeObserverProvider } from '$lib/index.js';

	let { children } = $props();
</script>

<!-- <div class="dark w-dvw bg-background"> -->
<Tooltip.Provider>
	<ResizeObserverProvider>
		{@render children()}
	</ResizeObserverProvider>
</Tooltip.Provider>
<!-- </div> -->
