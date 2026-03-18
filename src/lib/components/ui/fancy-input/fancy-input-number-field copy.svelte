<script lang="ts" module>
  export type FancyInputNumberFieldProps = {
    class?: string;
    value: number;
    editable?: boolean;
    min: number;
    max: number;
    step?: number;
    altstep?: number;
    shiftstep?: number;
    fractionDigits?: number;
    wholeDigits?: number;
    defaultValue?: number;
    dragDistance?: number;
    fieldState?: "display" | "drag" | "focus" | "edit" | "textedit";
    prev?: Function;
    next?: Function;
    separatorToNext?: string;
    textSizeClass?: string;
    "aria-valuetext"?: string;
    // why "focus" is needed:
    // - you type "10" in hour field
    // - now you move to highlighting minute field, with state="focus"
    // - you type ":" to move to the minute field, even though the computer already knows you're here. this move you into state="edit"
    // - now that you're in "edit", if you type ":" again, it will move you to second field
  };
</script>

<script lang="ts">
  import { getLuid } from "$lib/luid";

  import { cn } from "$lib/utils";
  import { onMount, type Snippet } from "svelte";

  let {
    value = $bindable(),
    fieldState = $bindable("display"),
    "aria-valuetext": ariaValuetext = value.toString(),
    ...restProps
  }: FancyInputNumberFieldProps = $props();
  const {
    class: className,
    editable = true,
    min,
    max,
    step = 1,
    altstep = NaN,
    shiftstep = NaN,
    fractionDigits = 0,
    wholeDigits = 1,
    defaultValue,
    dragDistance = 12,
    prev: propPrev,
    next: propNext,
    separatorToNext,
    textSizeClass = "text-base",
  } = restProps;

  const luid = getLuid();

  let textValue: string = $derived.by(() => {
    let result = value.toFixed(fractionDigits);
    const numLeadingZeroes = Math.max(wholeDigits - value.toFixed(0).length, 0);
    for (let i = 0; i < numLeadingZeroes; i++) result = "0" + result;
    return result;
  });

  function prev() {
    if (!propPrev) return;
    fieldState = "display";
    console.log(luid, "prev: fieldState = display");
    propPrev();
  }
  function next() {
    if (!propNext) return;
    fieldState = "display";
    console.log(luid, "next: fieldState = display");
    propNext();
  }

  function increment(event: MouseEvent | KeyboardEvent, dir: 1 | -1) {
    let increment = step;
    if (shiftstep && event.shiftKey) increment = shiftstep;
    if (altstep && event.altKey) increment = altstep;
    value = value + increment * dir;
  }

  let lastDragPos: MouseEvent | null = null;

  function sign(x: number): 1 | -1 {
    if (x < 0) return -1;
    return 1;
  }

  let textInput: HTMLInputElement | null = $state(null);
  onMount(() => {
    window.addEventListener("mousemove", e => {
      if (
        lastDragPos &&
        Math.abs(e.clientY - lastDragPos?.clientY) > dragDistance
      ) {
        increment(e, sign(lastDragPos.clientY - e.clientY));
        lastDragPos = e;
      }
    });
    window.addEventListener("click", e => {
      if ((e.target as HTMLDivElement)?.dataset?.numberFieldLuid === luid)
        return;
      fieldState = "display";
      // console.log(luid, "window-click: fieldState = display");
    });
    $effect(() => {
      if (fieldState === "textedit" && textInput) {
        textInput.focus();
        // console.log("focusing");
      }
    });
  });

  // $inspect(luid, fieldState);
</script>

<div
  data-number-field-luid={luid}
  class={cn(
    "tabular-nums slashed-zero self-stretch flex items-center relative",
    fieldState === "focus" || fieldState === "edit" ? "bg-Highlight" : "",
    textSizeClass,
    className
  )}
  role="spinbutton"
  aria-valuenow={value}
  aria-valuemin={min}
  aria-valuemax={max}
  aria-valuetext={ariaValuetext}
  tabindex="0"
  onfocus={() => {
    fieldState = "focus";
    // console.log(luid, "onfocus: fieldState = focus");
  }}
  onblur={e => {
    fieldState = "display";
    // console.log(luid, "onblur: fieldState = display");
    // console.log(e);
  }}
  onmousedown={e => {
    if (fieldState !== "display") return;
    lastDragPos = e;
    fieldState = "drag";
    // console.log(luid, "mousedown: fieldState = drag");
    window.addEventListener(
      "mouseup",
      e => {
        lastDragPos = null;
        fieldState = "display";
        // console.log(luid, "mouseup: fieldState = display");
      },
      { once: true }
    );
  }}
  onkeydown={e => {
    if (e.key === "ArrowUp") increment(e, 1);
    if (e.key === "ArrowDown") increment(e, -1);
  }}
  onclick={e => {
    if (fieldState === "edit") {
      fieldState = "textedit";
      // console.log(luid, "onclick: fieldstate = textedit");
    }
    if (fieldState === "focus") {
      fieldState = "textedit";
      // console.log(luid, "onclick: fieldstate = textedit");
    }
    if (fieldState === "display") {
      fieldState = "focus";
      // console.log(luid, "onclick: fieldstate = focus");
    }
    // e.stopPropagation();
  }}
>
  <div
    class={cn("relative tabular-nums h-min leading-none")}
    data-number-field-luid={luid}
  >
    <div data-number-field-luid={luid}>
      {textValue}
    </div>
    <input
      data-number-field-luid={luid}
      bind:this={textInput}
      type="text"
      name=""
      id=""
      class="absolute inset-0 bg-background {fieldState === 'textedit'
        ? 'inline'
        : 'hidden'}"
    />
  </div>
</div>
