<script lang="ts">
  import Half from "./half.svelte";

  let accentHue = $state(52.94);
  let styleTag = $derived(
    `<style>:root {--accent-hue-oklch: ${accentHue}}</style>`
  );
</script>

{@html styleTag}

<input type="range" bind:value={accentHue} min={0} max={360} />

<div class="grid grid-cols-2">
  <Half />
  <!-- <div class="dark">
    <Half />
  </div> -->
</div>
