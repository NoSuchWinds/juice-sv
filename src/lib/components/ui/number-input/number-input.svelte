<script lang="ts" module>
  export type NumberInputProps = {
    value: number;
    editable?: boolean;
    min: number;
    max: number;
    step?: number;
    altstep?: number;
    shiftstep?: number;
    precision?: number;
    defaultValue?: number;
    hideTooltip?: boolean;
    dragDistance?: number;
    suffix?: string;
    positivePlusPrefix?: boolean;
    class?: string;
    extraButton?: Snippet;
    extraButtonOnclick?: MouseEventHandler<HTMLButtonElement>;
    extraButtonClass?: string;
  };
</script>

<script lang="ts">
  // import "$lib/app.css";
  import { onMount, type Snippet } from "svelte";
  // import Tooltip from '$lib/components/Tooltip.svelte';
  import * as Tooltip from "$lib/components/ui/tooltip";
  import { clamp, cn, padZeroesRight } from "$lib/utils";
  import { resolveRoute } from "$app/paths";
  import type { MouseEventHandler } from "svelte/elements";

  let {
    value = $bindable(),
    editable = $bindable(true),
    ...props
  }: NumberInputProps = $props();
  const {
    min,
    max,
    step = 1,
    altstep = NaN,
    shiftstep = NaN,
    precision = 0.01,
    defaultValue,
    hideTooltip = true,
    dragDistance = 12,
    suffix = "",
    positivePlusPrefix = false,
    class: className = "",
    extraButton,
    extraButtonOnclick,
    extraButtonClass,
  } = props;

  let entryMode = $state(false);

  // TODO: with widget focused, press Enter, RightArrow, Enter
  // TODO: tabbing through; shouldn't have to press Enter for edit mode
  // TODO: edit mode should never be enabled if widget isn't focused (2 can be edited at once)
  // TODO: doubleclick event is prevented from bubbling
  // TODO: widget is 26px high; should be 24
  // TODO: when label is clicked, widget should be focused
  // TODO: ~~make one that can deal with powers as well as decimals~~
  // TODO: fix: shift + up/down highlights text
  // TODO: implement read-only mode
  // TODO: implement better-than-floating-point precision
  // TODO: customizably multiple fields to allow for input of, say, time

  let widgetEl: HTMLElement | null = null;
  let display: HTMLElement | null = null;
  let displayBox: HTMLElement | null = null;
  let entry: HTMLElement | null = null;
  let entryBox: HTMLElement | null = null;

  const minStep = Math.min(
    isNaN(step) ? Infinity : step,
    isNaN(altstep) ? Infinity : altstep,
    isNaN(shiftstep) ? Infinity : shiftstep,
  );
  const roundingPower = Math.min(Math.floor(Math.log10(precision)), 0) * -1;
  let niceValue = $derived(formatVaue(value));

  function formatVaue(value: number): string {
    return (
      (positivePlusPrefix && value >= 0 ? "+" : "") +
      padZeroesRight(value, roundingPower) +
      suffix
    );
  }

  // $inspect(value, niceValue);

  function increment(event: MouseEvent | KeyboardEvent, dir: 1 | -1) {
    let increment = step;
    if (shiftstep && event.shiftKey) increment = shiftstep;
    if (altstep && event.altKey) increment = altstep;
    setValue(value + increment * dir);
  }

  function setValue(val: number) {
    const preValue = clamp(min, val, max);
    value = Math.round(preValue * 10 ** roundingPower) / 10 ** roundingPower;
  }

  const tooltipValues = [];
  if (altstep) tooltipValues.push("Hold <code>alt</code> for finer adjustment");
  if (shiftstep)
    tooltipValues.push("Hold <code>shift</code> for coarser adjustment");
  const tooltipHTML = tooltipValues.join("<br>");

  const minWidth =
    Math.max(
      ...[min, min + precision, max, max - precision].map(
        (v) => formatVaue(v).length,
      ),
    ) + 0;

  let lastDragPos: MouseEvent | null = null;
  onMount(() => {
    if (defaultValue !== undefined) {
      displayBox?.addEventListener("dblclick", () => {
        setValue(defaultValue);
      });
    }
    widgetEl?.addEventListener("mousedown", (e) => {
      lastDragPos = e;
      window.addEventListener(
        "mouseup",
        (e) => {
          lastDragPos = null;
        },
        { once: true },
      );
    });
    window.addEventListener("mousemove", (e) => {
      if (
        lastDragPos &&
        Math.abs(e.clientY - lastDragPos?.clientY) > dragDistance
      ) {
        increment(e, sign(lastDragPos.clientY - e.clientY));
        lastDragPos = e;
      }
    });

    // let keyboardEntryVal: string | null = null;
    // displayBox?.addEventListener('click', beginKeyboardEntry);
    // widgetEl?.addEventListener('keydown', (e) => {
    // 	if (e.code === 'Enter' && keyboardEntryVal === null) {
    // 		e.stopPropagation();
    // 		beginKeyboardEntry();
    // 	}
    // });
    // function beginKeyboardEntry(e?: Event) {
    // 	if (!entry || !entryBox) return;
    // 	e?.stopPropagation();
    // 	entry.innerText = niceValue.toString();
    // 	entryBox.style.display = 'block';
    // 	window.addEventListener('click', cancelKeyboardEntry);
    // 	displayBox?.addEventListener('blur', cancelKeyboardEntry);
    // 	window.addEventListener('keydown', handleKeyboardEntry);
    // 	keyboardEntryVal = '';
    // }
    // function handleKeyboardEntry(e: KeyboardEvent) {
    // 	if (!entry || !entryBox || keyboardEntryVal === null) return;
    // 	if (e.code === 'Escape') return cancelKeyboardEntry();
    // 	if (e.code.slice(0, 5) === 'Digit' || e.code === 'Period' || e.code === 'Minus')
    // 		keyboardEntryVal += e.key;
    // 	if (e.code === 'Backspace') keyboardEntryVal = keyboardEntryVal.slice(0, -1);
    // 	entry.innerText = keyboardEntryVal;
    // 	if (e.code === 'Enter') confirmKeyboardEntry();
    // }
    // function confirmKeyboardEntry() {
    // 	if (!entry || !entryBox) return;
    // 	if (keyboardEntryVal === null) return cancelKeyboardEntry();
    // 	setValue(parseFloat(keyboardEntryVal));
    // 	cancelKeyboardEntry();
    // }
    // function cancelKeyboardEntry() {
    // 	if (!entry || !entryBox) return;
    // 	entryBox.style.display = '';
    // 	window.removeEventListener('click', cancelKeyboardEntry);
    // 	displayBox?.removeEventListener('blur', cancelKeyboardEntry);
    // 	window.removeEventListener('keydown', handleKeyboardEntry);
    // 	keyboardEntryVal = null;
    // }
    $effect(() => {
      if (!editable) {
        // cancelKeyboardEntry();
        lastDragPos = null;
      }
    });
  });

  function sign(x: number): 1 | -1 {
    if (x < 0) return -1;
    return 1;
  }
</script>

{#snippet widget()}
  <span
    bind:this={widgetEl}
    class={cn(
      "parent border border-input rounded-sm overflow-clip inline-flex",
      editable ? "shadow-xs" : "read-only cursor-not-allowed",
      className,
    )}
    onkeydown={(e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        increment(e, 1);
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        increment(e, -1);
      }
    }}
    role="spinbutton"
    aria-valuemin={min}
    aria-valuemax={max}
    aria-valuenow={value}
    tabindex="0"
  >
    <div
      bind:this={displayBox}
      class="font-mono select-none relative grow flex items-center justify-end {editable
        ? 'bg-background text-foreground'
        : 'bg-secondary text-secondary-foreground opacity-50'}"
      style="--min-width:{minWidth}ch"
    >
      <div bind:this={display} class="display mx-1 text-right">
        {niceValue}
      </div>
      <div
        bind:this={entryBox}
        class="entry-box hidden absolute top-0 bg-background"
      >
        <input type="number" bind:this={entry} class="entry m-1" />
      </div>
    </div>
    <div class="spinner border-l border-l-input grid grid-rows-2">
      <div
        onclick={(e) => increment(e, 1)}
        onkeydown={(e) => e.preventDefault()}
        aria-hidden="true"
        class="text-[.5rem] flex place-items-end cursor-default bg-secondary text-secondary-foreground
				{editable
          ? 'hover:bg-secondary-hover'
          : 'opacity-50'} transition-all px-1 select-none"
      >
        ▲
      </div>
      <div
        onclick={(e) => increment(e, -1)}
        onkeydown={(e) => e.preventDefault()}
        aria-hidden="true"
        class="text-[.5rem] flex place-items-start cursor-default bg-secondary text-secondary-foreground
				{editable
          ? 'hover:bg-secondary-hover'
          : 'opacity-50'} transition-all px-1 select-none"
      >
        ▼
      </div>
    </div>
    {#if extraButton}
      <button
        class={cn(
          "extra-button bg-secondary hover:bg-secondary-hover text-secondary-foreground border-l border-l-input px-0.5 cursor-pointer transition-all",
          extraButtonClass,
        )}
        onclick={extraButtonOnclick}
      >
        {@render extraButton()}
      </button>
    {/if}
  </span>
{/snippet}

{#if tooltipHTML && !hideTooltip}
  <Tooltip.Root>
    <Tooltip.Trigger>
      {@render widget()}
    </Tooltip.Trigger>
    <Tooltip.Content>
      {@html tooltipHTML}
    </Tooltip.Content>
  </Tooltip.Root>
{:else}
  {@render widget()}
{/if}

<style>
  .display {
    min-width: var(--min-width);
  }

  .entry-box {
    width: var(--min-width);
    width: 100%;
  }

  .entry {
    background-color: Highlight;
    line-height: 1;
    /* width: 100%; */
  }
</style>
