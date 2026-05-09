<script lang="ts">
	import '$lib/theme.css';
	import { TooltipProvider } from '$lib/components/ui/tooltip/index.js';

	let { children } = $props();
</script>

<!-- <div class="dark w-dvw bg-background"> -->
<TooltipProvider>
	{@render children()}
</TooltipProvider>
<!-- </div> -->
