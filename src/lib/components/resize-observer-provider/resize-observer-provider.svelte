<script lang="ts" module>
  export type ResizeObserverProviderProps = {
    children?: Snippet;
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";

  let { children }: ResizeObserverProviderProps = $props();
</script>

{@render children?.()}
