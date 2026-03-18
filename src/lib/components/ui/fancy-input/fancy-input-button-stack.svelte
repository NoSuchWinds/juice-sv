<script lang="ts" module>
  export type FancyInputButtonStackProps = {
    class?: string;
    children?: Snippet;
    border?: "" | "r" | "l" | "rl";
  };
</script>

<script lang="ts">
  import { cn } from "$lib/utils";
  import type { Snippet } from "svelte";

  const {
    class: className,
    children,
    border = "",
  }: FancyInputButtonStackProps = $props();
</script>

<span
  class={cn(
    "flex flex-col group-[.fancy-input-root]:last:rounded-r-sm group-[.fancy-input-root]:first:rounded-l-sm overflow-clip",
    border.includes("r") ? "border-r border-r-input" : "",
    border.includes("l") ? "border-l border-l-input" : "",
    className
  )}
>
  {@render children?.()}
</span>
