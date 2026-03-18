<script lang="ts" module>
  export type TimeInputProps = {
    hour: number;
    minute: number;
  };
</script>

<script lang="ts">
  import * as FancyInput from "$lib/components/ui/fancy-input";
  import { Clock } from "@lucide/svelte";

  let values = $state([
    new FancyInput.SubValueNumerical({
      name: "hour",
      order: 0,
      value: 10,
      min: 0,
      max: 23,
      afterMin: "wrapAround",
      afterMax: "wrapAround",
      stringify: {
        fractionDigits: 0,
        wholeDigits: 2,
      },
    }),
    new FancyInput.SubValueNumerical({
      name: "minute",
      order: 1,
      value: 28,
      shiftStep: 5,
      min: 0,
      max: 59,
      afterMin: (getSubValueByName) => {
        getSubValueByName("minute")?.setValue(59);
        getSubValueByName("hour")?.increment(null, -1);
      },
      afterMax: (getSubValueByName) => {
        getSubValueByName("minute")?.setValue(0);
        getSubValueByName("hour")?.increment(null, +1);
      },
      stringify: {
        fractionDigits: 0,
        wholeDigits: 2,
      },
    }),
  ]);
</script>

<FancyInput.Root>
  <FancyInput.Provider
    position="outer"
    class="rounded-r-none focus:z-0"
    bind:values
  >
    <FancyInput.ContentArea class="gap-0.5">
      <FancyInput.NumberField2 valueName="hour" />
      :
      <FancyInput.NumberField2 valueName="minute" />
    </FancyInput.ContentArea>
  </FancyInput.Provider>
  <FancyInput.Button border="l">
    <Clock size={14} />
  </FancyInput.Button>
</FancyInput.Root>
