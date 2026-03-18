<script lang="ts" module>
  let getSubValueByName: (name: string) => FancyInputSubValue | undefined = (
    name: string
  ) => undefined;

  export type FancyInputFieldState =
    | "display"
    | "drag"
    | "focus"
    | "edit"
    | "textedit";

  export class FancyInputSubValueNumerical {
    subValueType: "numerical" = "numerical";
    order: number;
    name: string; // for refering to the subvalue
    value: number; // current value; must have two-way binding
    min: number;
    max: number;
    step: number = 1;
    shiftStep: number = NaN; // NaN for key to have no effect
    altStep: number = NaN;
    afterMin: // what happens when you try to set the value to less than `min`
    | "stop" // flush to min
      | "wrapAround" // wrap around to the max value  // TODO: broken for shiftStep
      | ((
          getSubValueByName: (name: string) => FancyInputSubValue | undefined
        ) => void) = "stop";
    afterMax:
      | "stop"
      | "wrapAround"
      | ((
          getSubValueByName: (name: string) => FancyInputSubValue | undefined
        ) => void) = "stop";
    stringify: //
    | {
          fractionDigits: number; // digits after the decimal place
          wholeDigits: number; // min # of digits before the decimal place (to pad with leading 0s). 1 for no padding.
          prefix?: string; // string inserted before the number. Default: ""
          suffix?: string; // string inserted after the number. Default: ""
          addPlusOnPositives?: boolean; // "+12.3" instead of "12.3", to match "-12.3". Default: false
        }
      | ((value: number) => string) = {
      fractionDigits: 0,
      wholeDigits: 1,
    };

    private _fieldState: FancyInputFieldState = $state("display");
    get fieldState(): FancyInputFieldState {
      return this._fieldState;
    }
    set fieldState(val: FancyInputFieldState) {
      this._fieldState = val;
      // console.log(`update fieldstate of "${this.name}" to "${val}"`);
    }

    constructor({
      name,
      order,
      value,
      min,
      max,
      step,
      shiftStep,
      altStep,
      afterMin,
      afterMax,
      stringify,
    }: {
      name: string;
      order: number;
      value: number;
      min: number;
      max: number;
      step?: number;
      shiftStep?: number;
      altStep?: number;
      afterMin?:
        | "stop"
        | "wrapAround"
        | ((
            getSubValueByName: (name: string) => FancyInputSubValue | undefined
          ) => void);
      afterMax?:
        | "stop"
        | "wrapAround"
        | ((
            getSubValueByName: (name: string) => FancyInputSubValue | undefined
          ) => void);
      stringify?:
        | {
            fractionDigits: number;
            wholeDigits: number;
            prefix?: string;
            suffix?: string;
            addPlusOnPositives?: boolean;
          }
        | ((value: number) => string);
    }) {
      this.name = name;
      this.order = order;
      this.value = $state(value);
      this.min = min;
      this.max = max;
      if (step) this.step = step;
      if (shiftStep) this.shiftStep = shiftStep;
      if (altStep) this.altStep = altStep;
      if (afterMin) this.afterMin = afterMin;
      if (afterMax) this.afterMax = afterMax;
      if (stringify) this.stringify = stringify;
    }

    setValue(value: number) {
      if (value > this.max) {
        if (this.afterMax === "stop") this.value = this.max;
        else if (this.afterMax === "wrapAround") this.value = this.min;
        else this.afterMax(getSubValueByName);
      } else if (value < this.min) {
        if (this.afterMin === "stop") this.value = this.min;
        else if (this.afterMin === "wrapAround") this.value = this.max;
        else this.afterMin(getSubValueByName);
      } else this.value = value;
    }

    increment(event: MouseEvent | KeyboardEvent | null, dir: 1 | -1) {
      let increment = this.step;
      if (this.shiftStep && event?.shiftKey) increment = this.shiftStep;
      if (this.altStep && event?.altKey) increment = this.altStep;
      this.setValue(this.value + increment * dir);
    }

    get textValue(): string {
      if (typeof this.stringify === "object") {
        let result: string = formatNum(
          this.value,
          this.stringify.fractionDigits,
          this.stringify.wholeDigits
        );
        if (this.stringify.addPlusOnPositives && this.value >= 0)
          result = "+" + result;
        return (
          (this.stringify.prefix || "") + result + (this.stringify.suffix || "")
        );
      } else return this.stringify(this.value);
    }
  }

  export class FancyInputSubValueOrderedList {
    subValueType: "orderedlist" = "orderedlist";
    order: number;
    name: string;
    value: number;
    listItems: string[];
    listAliases: string[][];
    afterMin: "stop" | "wrapAround" | (() => void) = "stop";
    afterMax: "stop" | "wrapAround" | (() => void) = "stop";
    getTextValue: (value: number, listItems: string[]) => string = (
      value: number,
      listItems: string[]
    ) => listItems[value];

    constructor({
      name,
      order,
      value,
      listItems,
      listAliases,
      afterMin,
      afterMax,
    }: {
      name: string;
      order: number;
      value: number;
      listItems: string[];
      listAliases?: string[][];
      afterMin?: "stop" | "wrapAround" | (() => void);
      afterMax?: "stop" | "wrapAround" | (() => void);
    }) {
      this.name = name;
      this.order = order;
      this.value = value;
      this.listItems = listItems;
      if (listAliases) this.listAliases = listAliases;
      else this.listAliases = Array<string[]>(listItems.length).fill([]);
      if (afterMin) this.afterMin = afterMin;
      if (afterMax) this.afterMax = afterMax;
    }

    setValue(value: number) {
      this.value = value;
    }

    increment(event: MouseEvent | KeyboardEvent | null, dir: 1 | -1) {
      this.setValue(this.value + dir);
    }
  }

  export type FancyInputSubValue = FancyInputSubValueNumerical;
  // | FancyInputSubValueOrderedList; //TODO

  export type FancyInputProviderProps = {
    class?: string;
    children: Snippet;
    position: "inner" | "outer";
    values: FancyInputSubValue[];
  };
</script>

<script lang="ts">
  import { cn, formatNum } from "$lib/utils";
  import { onMount, setContext, type Snippet } from "svelte";

  let {
    children,
    values = $bindable(),
    ...restProps
  }: FancyInputProviderProps = $props();
  const { position, class: className } = restProps;
  values.sort((a, b) => a.order - b.order);

  let bigState: FancyInputFieldState = $state("display");
  let currentSubValueName: string | null = $state(null);
  let currentSubValue: FancyInputSubValue | null = $derived.by(() => {
    if (currentSubValueName === null) return null;
    let subValue = getSubValueByName(currentSubValueName);
    return subValue ? subValue : null;
  });

  getSubValueByName = (name: string): FancyInputSubValue | undefined => {
    return values.find((e) => e.name === name);
  };

  let provider: HTMLSpanElement;

  setContext("subValues", values);
  setContext("getSubValueByName", getSubValueByName);

  $effect(() => {
    // sync bigState to individual subvalue fieldStates
    if (bigState === "display" || currentSubValueName === null) {
      values.forEach((subValue) => (subValue.fieldState = "display"));
    } else if (bigState === "focus") {
      values.forEach((subValue) => (subValue.fieldState = "display"));
      if (currentSubValue) currentSubValue.fieldState = "focus";
    }
  });

  onMount(() => {
    document.addEventListener(
      "mousedown",
      (e) => {
        if (provider.contains(e.target as Node)) {
          if ((e.target as HTMLElement).closest("[data-fancy-input-field]")) {
            let fieldElement = (e.target as HTMLElement).closest(
              "[data-fancy-input-field]"
            ) as HTMLElement;
            let valueName = fieldElement.dataset.valueName;
            if (valueName) {
              bigState = "focus";
              currentSubValueName = valueName;
            }
          }
          console.log(e.target);
        } else {
          bigState = "display";
          currentSubValueName = null;
        }
      },
      { capture: true }
    );
    provider.addEventListener("focus", (e) => {
      if (bigState === "focus") return;
      bigState = "focus";
      currentSubValueName = values[0].name;
    });
    provider.addEventListener("blur", (e) => {
      bigState = "display";
      currentSubValueName = null;
    });
    provider.addEventListener("keydown", (e) => {
      if (!currentSubValue) return;
      if (e.key === "ArrowUp") {
        currentSubValue.increment(e, +1);
        e.preventDefault();
      }
      if (e.key === "ArrowDown") {
        currentSubValue.increment(e, -1);
        e.preventDefault();
      }
      if (e.key === "ArrowRight" && bigState === "focus") {
        let currentIndex = values.findIndex(
          (sv) => sv.name === currentSubValueName
        );
        if (currentIndex < values.length - 1) {
          // not last
          currentSubValueName = values[currentIndex + 1].name;
          e.preventDefault();
        }
      }
      if (e.key === "ArrowLeft" && bigState === "focus") {
        let currentIndex = values.findIndex(
          (sv) => sv.name === currentSubValueName
        );
        if (currentIndex > 0) {
          // not first
          currentSubValueName = values[currentIndex - 1].name;
          e.preventDefault();
        }
      }
    });
  });
</script>

<span
  class={cn(
    "fancy-input-providder flex flex-row",
    position === "outer" ? "rounded-sm" : "",
    className
  )}
  tabindex="0"
  role="spinbutton"
  bind:this={provider}
  onfocus={() => {
    values[0].fieldState = "focus";
  }}
>
  {@render children()}
</span>
