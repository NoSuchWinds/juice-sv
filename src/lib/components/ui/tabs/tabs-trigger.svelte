<script lang="ts">
  import { Tabs as TabsPrimitive } from "bits-ui";
  import { cn } from "$lib/utils.js";
  import type { Snippet } from "svelte";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: TabsPrimitive.TriggerProps & { children: Snippet<[]> } = $props();
</script>

<TabsPrimitive.Trigger bind:ref data-slot="tabs-trigger" {...restProps}>
  {#snippet child({ props })}
    <div class="flex flex-col items-center">
      <button
        class={cn(
          "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent px-2 py-1 text-sm font-medium transition-[color,box-shadow] focus-visible:outline-1 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
          className
        )}
        {...props}>{@render children()}</button
      >
      <!-- <div class="w-6 h-1 rounded-t-full -mt-1"></div> -->
    </div>
  {/snippet}
</TabsPrimitive.Trigger>

<style>
  :has([data-state="active"]) div {
    background-color: var(--color-primary);
  }
</style>
