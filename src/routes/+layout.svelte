<script lang="ts">
	import '$lib/theme.css';
	import { TooltipProvider } from '$lib/components/ui/tooltip/index.js';
	import { KbdShortcutProvider } from '$lib/index.js';

	let { children } = $props();
</script>

<!-- <div class="dark w-dvw bg-background"> -->
<TooltipProvider>
	<KbdShortcutProvider>
		{@render children()}
	</KbdShortcutProvider>
</TooltipProvider>
<!-- </div> -->
