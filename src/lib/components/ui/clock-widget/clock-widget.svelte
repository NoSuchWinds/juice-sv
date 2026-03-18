<script lang="ts" module>
  export type ClockWidgetProps<
    IncludeSeconds extends boolean = boolean,
    ClockType extends "12hour" | "24hour" = "12hour" | "24hour",
  > = {
    class?: string;
    faceSize?: string;
    includeSeconds: IncludeSeconds;
    clockType: ClockType;
    hours: number;
    minutes: number;
    onDayChange?: (dir: -1 | 1) => void;
  } & (IncludeSeconds extends true
    ? { seconds: number } // TODO: seems to not actually be required?
    : { seconds?: undefined }) &
    (ClockType extends "12hour"
      ? { period: "am" | "pm" }
      : { period?: undefined });
</script>

<script lang="ts">
  import { clamp, cn } from "$lib/utils";
  import { onMount } from "svelte";

  let {
    hours = $bindable(), // TODO:
    minutes = $bindable(),
    seconds = $bindable(),
    period = $bindable(),
    faceSize = "14rem",
    ...restProps
  }: ClockWidgetProps = $props();
  const {
    class: className = "",
    includeSeconds,
    clockType,
    onDayChange,
  } = restProps;

  function changeHour(by: number) {
    // console.log("changeHour", by);
    hours += by;
    switch (clockType) {
      case "12hour":
        switch (period) {
          case "am":
            if (hours < 0) {
              hours += 12;
              period = "pm";
              if (onDayChange) onDayChange(-1);
            }
            if (hours >= 12) {
              hours = hours % 12;
              period = "pm";
            }
            break;
          case "pm":
            if (hours < 0) {
              hours += 12;
              period = "am";
            }
            if (hours >= 12) {
              hours = hours % 12;
              period = "am";
              if (onDayChange) onDayChange(1);
            }
            break;
        }
        break;
      case "24hour":
        if (hours >= 24) {
          hours = hours % 24;
          if (onDayChange) onDayChange(1);
        }
        if (hours < 0) {
          hours += 24;
          if (onDayChange) onDayChange(-1);
        }
        break;
    }
  }
  function changeMinute(by: number) {
    // console.log("changeMinute", by);
    const oldMinutes = minutes;
    minutes = (minutes + by + 60) % 60;
    // console.log("minutes", oldMinutes, minutes);
    if (oldMinutes > 45 && minutes < 15) changeHour(1);
    if (oldMinutes < 15 && minutes > 45) changeHour(-1);
  }
  function changeSecond(by: number) {
    // console.log("changeSecond", by);
    if (seconds === undefined) return;
    const oldSeconds = seconds;
    seconds = (seconds + by + 60) % 60;
    // console.log("seconds", oldSeconds, seconds);
    if (oldSeconds > 45 && seconds < 15) changeMinute(1);
    if (oldSeconds < 15 && seconds > 45) changeMinute(-1);
  }

  let drag: false | "hour" | "minute" | "second" = false;
  let faceEl: HTMLDivElement;

  onMount(() => {
    document.addEventListener("mousemove", (e) => {
      if (!drag) return;
      const faceElRect = faceEl.getBoundingClientRect();
      const faceElCenter = {
        X: faceElRect.left + (faceElRect.right - faceElRect.left) / 2,
        Y: faceElRect.top + (faceElRect.bottom - faceElRect.top) / 2,
      };
      const posX = e.clientX - faceElCenter.X;
      const posY = e.clientY - faceElCenter.Y;
      const anglePercent = (Math.atan2(posY, posX) / (Math.PI * 2) + 1.25) % 1;
      const value =
        drag === "hour" ? (anglePercent * 12) % 1 : (anglePercent * 60) % 1;
      switch (drag) {
        case "hour":
          const newHours = Math.floor(anglePercent * 12);
          changeHour(newHours - hours); // TODO: fix
          break;
        case "minute":
          const newMinutes = Math.floor(anglePercent * 60);
          changeMinute(newMinutes - minutes);
          break;
        case "second":
          if (seconds === undefined) break;
          const newSeconds = Math.floor(anglePercent * 60);
          changeSecond(newSeconds - seconds);
          break;
      }
    });

    document.addEventListener("mouseup", () => {
      drag = false;
    });
  });
</script>

<div
  class={cn(
    "clock-face border rounded-full bg-background relative select-none",
    className,
  )}
  style="--face-size: {faceSize}"
  bind:this={faceEl}
>
  <div class="clock-face-nums size-full absolute inset-0">
    <p style="--number: 0">12</p>
    <p style="--number: 1">1</p>
    <p style="--number: 2">2</p>
    <p style="--number: 3">3</p>
    <p style="--number: 4">4</p>
    <p style="--number: 5">5</p>
    <p style="--number: 6">6</p>
    <p style="--number: 7">7</p>
    <p style="--number: 8">8</p>
    <p style="--number: 9">9</p>
    <p style="--number: 10">10</p>
    <p style="--number: 11">11</p>
  </div>
  <div class="clock-face-hands size-full absolute inset-0">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="hour-hand border-l-4 border-l-black"
      style="--rotation: {(((hours % 12) + minutes / 60) / 12) * 360}deg"
      onmousedown={() => {
        drag = "hour";
      }}
    ></div>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="minute-hand border-l-2 border-l-black"
      style="--rotation: {(((minutes % 60) + (seconds || 0) / 60) / 60) *
        360}deg"
      onmousedown={() => {
        drag = "minute";
      }}
    ></div>
    {#if includeSeconds && seconds !== undefined}
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="second-hand border-l-1 border-l-red-500"
        style="--rotation: {((seconds % 60) / 60) * 360}deg"
        onmousedown={() => {
          drag = "second";
        }}
      ></div>
    {/if}
  </div>
  {#if clockType === "12hour"}
    <p
      class="absolute top-1/2 left-1/2 -translate-1/2 bg-background px-1 text-sm rounded-lg"
    >
      {period?.toUpperCase()}
    </p>
  {/if}
</div>

<p>{hours}h {minutes}m {seconds}s</p>

<style>
  .clock-face {
    width: var(--face-size);
    height: var(--face-size);
  }
  .clock-face-nums > p {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%)
      translateX(
        calc(
          cos((var(--number) / 12 - 0.25) * 2 * 3.1415) *
            (var(--face-size) / 2 - 1.5ch)
        )
      )
      translateY(
        calc(
          sin((var(--number) / 12 - 0.25) * 2 * 3.1415) *
            (var(--face-size) / 2 - 1.5ch)
        )
      );
  }
  .clock-face-hands > div {
    position: absolute;
    bottom: 50%;
    left: 50%;
    transform: rotate(var(--rotation));
    transform-origin: bottom;
  }
  .clock-face-hands > .hour-hand {
    height: calc((var(--face-size) / 2 - 2.5ch) * 0.75);
  }
  .clock-face-hands > .minute-hand {
    height: calc(var(--face-size) / 2 - 2.5ch);
  }
  .clock-face-hands > .second-hand {
    height: calc(var(--face-size) / 2 - 2.5ch);
  }
</style>
