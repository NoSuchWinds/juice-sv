<script lang="ts">
  import * as Tooltip from "$lib/components/ui/tooltip";
  import {
    NumberInput,
    type NumberInputProps,
  } from "$lib/components/ui/number-input";
  import * as FancyInput from "$lib/components/ui/fancy-input";
  import { MathField } from "$lib/components/ui/math-field";
  import { Hash, Radical, Pencil } from "@lucide/svelte";
  import { cn } from "$lib/utils";
  import { convertLatexToMathMl } from "mathlive";

  let {
    state = $bindable("digits"),
    value = $bindable(),
    digitValue,
    mathValue,
    min,
    max,
    step = 1,
    altstep = NaN,
    shiftstep = NaN,
    class: className,
    ...restProps
  }: {
    state?: "digits" | "math";
    digitValue: number;
    mathValue: string;
  } & NumberInputProps = $props();
</script>

<div class="">
  <!-- <NumberInput
    class={cn("min-h-9 min-w-32", className)}
    {...restProps}
    extraButtonOnclick={() => {
      if (state === "digits") state = "math";
      else state = "digits";
    }}
    extraButtonClass="px-1"
  >
    {#snippet extraButton()}
      {#if state === "digits"}
        <Radical size={16} />
      {:else}
        <Hash size={16} />
      {/if}
    {/snippet}
  </NumberInput> -->
  <FancyInput.Root>
    <FancyInput.Button
      border="r"
      onclick={() => {
        if (state === "digits") state = "math";
        else state = "digits";
      }}
    >
      {#if state === "digits"}
        <Radical size={14} />
      {:else}
        <Hash size={14} />
      {/if}
    </FancyInput.Button>
    <FancyInput.ContentArea>
      {#if state === "digits"}
        <FancyInput.NumberField
          value={digitValue}
          {min}
          {max}
          {step}
          {altstep}
          {shiftstep}
          fractionDigits={3}
        />
      {:else}
        <math display="inline">
          {@html convertLatexToMathMl(mathValue)}
        </math>
      {/if}
    </FancyInput.ContentArea>
    {#if state === "digits"}
      <FancyInput.UpDown border="l" />
    {:else}
      <FancyInput.Button border="l">
        <Pencil size={14} />
      </FancyInput.Button>
    {/if}
  </FancyInput.Root>
</div>
