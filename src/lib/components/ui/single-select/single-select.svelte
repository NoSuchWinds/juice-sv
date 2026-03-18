<script lang="ts" module>
  export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
  };
</script>

<script lang="ts">
  import * as Select from "$lib/components/ui/select";

  let {
    value = $bindable(""),
    ...restProps
  }: {
    options: string[] | SelectOption[];
    value?: string;
    placeholder?: string;
    size?: "sm" | "default";
  } = $props();
  const { placeholder = "Select an option", size = "default" } = restProps;
  const options: SelectOption[] = (() => {
    if (restProps.options.length === 0) return [];
    if (typeof restProps.options[0] === "string")
      return (restProps.options as string[]).map((e) => {
        return { value: e, label: e };
      });
    else return restProps.options as SelectOption[];
  })();

  let triggerValue: string = $derived.by(() => {
    if (["", null, undefined].includes(value)) return placeholder;
    else return options.find((e) => e.value === value)?.label ?? placeholder;
  });
</script>

<!-- TODO: add <Label> compatibility -->

<Select.Root bind:value type="single">
  <Select.Trigger {size}>
    <div class="flex flex-col items-start">
      <div>
        {triggerValue}
      </div>
      {#each options as option}
        <div class="h-0 invisible">{option.label}</div>
      {/each}
    </div>
  </Select.Trigger>
  <Select.Content>
    {#each options as option}
      <Select.Item {...option}>{option.label}</Select.Item>
    {/each}
  </Select.Content>
</Select.Root>
