<script lang="ts" module>
  export type FancyInputButtonProps = {
    class?: string;
    children?: Snippet;
    border?: "" | "r" | "l" | "rl";
    onclick?: MouseEventHandler<HTMLElement>;
    ariaHide?: boolean;
  };
</script>

<script lang="ts">
  import { cn } from "$lib/utils";
  import type { Snippet } from "svelte";
  import type { MouseEventHandler } from "svelte/elements";

  const {
    class: className,
    children,
    border = "",
    onclick,
    ariaHide = false,
  }: FancyInputButtonProps = $props();
</script>

{#if ariaHide}
  <div
    class={cn(
      "bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-center px-1 group-[.fancy-input-root]:last:rounded-r-sm group-[.fancy-input-root]:first:rounded-l-sm",
      border.includes("r") ? "border-r border-r-input" : "",
      border.includes("l") ? "border-l border-l-input" : "",
      className
    )}
    aria-hidden={true}
    {onclick}
  >
    {@render children?.()}
  </div>
{:else}
  <button
    class={cn(
      "bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-center px-1 group-[.fancy-input-root]:last:rounded-r-sm group-[.fancy-input-root]:first:rounded-l-sm cursor-pointer",
      border.includes("r") ? "border-r border-r-input" : "",
      border.includes("l") ? "border-l border-l-input" : "",
      className
    )}
    {onclick}
  >
    {@render children?.()}
  </button>
{/if}
