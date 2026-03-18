<script lang="ts">
  import "mathlive";
  import {
    type MathfieldElementAttributes,
    type MathfieldElement,
  } from "mathlive";
  import { onMount } from "svelte";
  import { on } from "svelte/events";

  let {
    value = $bindable(""),
    ...restProps
  }: { value?: string } & Partial<MathfieldElementAttributes> = $props();

  let template: HTMLTemplateElement;
  let mountPoint: HTMLDivElement;

  const init = (node: MathfieldElement) => {
    $effect(() => {
      if (value) node.value = value;
    });
    $effect(() => {
      return on(node, "input", () => {
        value = node.value;
      });
    });
  };

  onMount(async () => {
    (globalThis as any).MathfieldElement.fontsDirectory = "/mathlive/fonts";
    (globalThis as any).MathfieldElement.soundsDirectory = "/mathlive/sounds";
    // TODO: maybe get rid of keypress sounds
    // TODO: maybe switch to CDN instead of self-hosted

    if (template && mountPoint) {
      mountPoint.innerHTML = "";
      mountPoint.append(template.content.cloneNode(true));
      const mf: MathfieldElement | null =
        mountPoint.querySelector("math-field");
      if (mf) init(mf);
    } else {
      console.error("Template not found for math-field!");
    }
  });
</script>

<div bind:this={mountPoint}>Loading math field…</div>
<!-- TODO: fix CLS with Skeleton -->

<template bind:this={template}>
  <math-field
    class="min-w-56 border border-input shadow-xs rounded-sm text-foreground"
  ></math-field>
</template>

<style>
  math-field {
    --primary: var(--color-primary);
    --hue: var(--accent-hue-hsl);
    --ui-menu-bg: var(--color-background);
    --ui-menu-text: var(--color-foreground);
    --ui-menu-bg-hover: var(--color-accent);
    --ui-menu-bg-active: var(--color-accent);
    --ui-menu-bg-active-muted: var(--color-accent);
    --ui-menu-text-hover: var(--color-accent-foreground);
    --ui-menu-text-active: var(--color-accent-foreground);
    --ui-menu-shadow: 0 0 0 1px var(--color-border),
      0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)),
      0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
    --ui-menu-divider: var(--color-border);
  }

  math-field::part(virtual-keyboard-toggle),
  math-field::part(menu-toggle) {
    height: 28px;
    width: 32px;
    color: var(--color-primary);
  }
</style>
