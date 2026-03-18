<script lang="ts" module>
  export type FancyInputButtonStackItemProps = {
    class?: string;
    children?: Snippet;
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
    onclick,
    ariaHide = false,
  }: FancyInputButtonStackItemProps = $props();
</script>

{#if ariaHide}
  <div
    class={cn(
      "bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-center px-1",
      className,
    )}
    aria-hidden={true}
    {onclick}
  >
    {@render children?.()}
  </div>
{:else}
  <button
    class={cn(
      "bg-secondary text-secondary-foreground hover:bg-secondary-hover flex items-center px-1 cursor-pointer",
      className,
    )}
    {onclick}
  >
    {@render children?.()}
  </button>
{/if}
