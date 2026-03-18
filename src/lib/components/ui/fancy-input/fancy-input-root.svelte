<script lang="ts" module>
  export type FancyInputRootProps = {
    class?: string;
    children?: Snippet;
  };

  // TODO: doubleclick event is prevented from bubbling
  // TODO: widget is 26px high; should be 24
  // TODO: when label is clicked, widget should be focused
  // TODO: ~~make one that can deal with powers as well as decimals~~
  // TODO: fix: shift + up/down highlights text
  // TODO: implement read-only mode
  // TODO: implement better-than-floating-point precision
  // TODO: customizably multiple fields to allow for input of, say, time
</script>

<script lang="ts">
  import { cn } from "$lib/utils";
  import type { Snippet } from "svelte";

  const { class: className, children }: FancyInputRootProps = $props();
</script>

<span
  class={cn(
    "fancy-input-root h-7 inline-flex bg-background text-foreground border border-input rounded-sm shadow-xs select-none group",
    className
  )}
  role="group"
>
  {@render children?.()}
</span>
