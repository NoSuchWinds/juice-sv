<script lang="ts" module>
  export type FancyInputUpDownProps = {
    border?: "" | "r" | "l" | "rl";
    class?: string;
    upClass?: string;
    downClass?: string;
    upOnclick?: MouseEventHandler<HTMLElement>;
    downOnclick?: MouseEventHandler<HTMLElement>;
    ariaHide?: boolean;
  };
</script>

<script lang="ts">
  import type { MouseEventHandler } from "svelte/elements";
  import * as FancyInput from "$lib/components/ui/fancy-input";
  import { cn } from "$lib/utils";

  const {
    border = "",
    class: className,
    upClass,
    downClass,
    upOnclick,
    downOnclick,
    ariaHide = true,
  }: FancyInputUpDownProps = $props();
</script>

<FancyInput.ButtonStack {border} class="grid grid-rows-2">
  <FancyInput.ButtonStackItem
    class={cn("text-[.5rem] flex items-end", upClass)}
    onclick={upOnclick}
    {ariaHide}
  >
    ▲
  </FancyInput.ButtonStackItem>
  <FancyInput.ButtonStackItem
    class={cn("text-[.5rem] flex items-start", downClass)}
    onclick={downOnclick}
    {ariaHide}
  >
    ▼
  </FancyInput.ButtonStackItem>
</FancyInput.ButtonStack>
