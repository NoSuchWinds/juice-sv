<script lang="ts">
  import "../app.css";
  import { TooltipProvider } from "$lib/components/ui/tooltip";

  let { children } = $props();
</script>

<!-- <div class="dark w-dvw bg-background"> -->
<TooltipProvider>
  {@render children()}
</TooltipProvider>
<!-- </div> -->
