<script lang="ts" module>
  export type TableDownloadWidgetDatatype =
    | "string"
    | "number"
    | "boolean"
    | "string[]"
    | "number[]"
    | "boolean[]"
    | "json"
    | "other";
  export type TableDownloadWidgetColumnSchema = {
    name: string;
    type: TableDownloadWidgetDatatype;
    desc?: string;
    maybeNull?: boolean;
    maybeUndefined?: boolean;
    includeByDefault?: boolean;
    handleJson?: "stringify" | "flatten";
    // jsonSubCols?: (TableDownloadWidgetColumnSchema & {location: string[]})[]
    handleOther?: {
      // remember to handle null and undefined values, if applicable
      json?: (value: any) => string;
      ts?: (value: any) => string;
      csv?: (value: any) => string;
      tabular?: (value: any) => string;
    };
  };
  export type TableDownloadWidgetFile = {
    name: string;
    exportTypes: ("json" | "ts" | "csv" | "tabular")[];
    schema: TableDownloadWidgetColumnSchema[];
    data: any[];
  };
</script>

<script lang="ts">
  // import ui from "$lib/uiConfig";
  // import { modal } from "./modalLogic.svelte";
  // import TabBar from "./TabBar.svelte";
  // import Button from "./Button.svelte";
  // import Checkbox from "./Checkbox.svelte";
  import { Button } from "$lib/components/ui/button/index";
  import * as Dialog from "$lib/components/ui/dialog/index";
  import * as Tabs from "$lib/components/ui/tabs/index";
  import { Checkbox } from "$lib/components/ui/checkbox/index";
  import { Label } from "$lib/components/ui/label/index";
  import { SingleSelect } from "$lib/components/ui/single-select";
  import { FileArchive } from "@lucide/svelte";

  const idid = (() => {
    let result = "";
    for (let i = 0; i < 8; i++)
      result += Math.floor(Math.random() * 16).toString(16);
    return result;
  })();

  const { file }: { file: TableDownloadWidgetFile } = $props();
  const allColNames: string[] = file.schema.map(e => e.name);
  // const allColNames: string[] = (() => {
  //   let result: string[] = [];
  //   file.schema.forEach((column) => {
  //     if (!(column.type === "json" && column.jsonSubCols))
  //       result.push(column.name);
  //     if (column.type === "json" && column.jsonSubCols) {
  //       column.jsonSubCols.forEach((subColumn) => result.push(subColumn.name));
  //     }
  //   });
  //   return result;
  // })();
  const allCols: TableDownloadWidgetColumnSchema[] = file.schema;
  let colsToInclude: string[] = $state(
    allCols.filter(e => e.includeByDefault !== false).map(e => e.name)
  );
  let allColsIncluded: boolean = $derived.by(() => {
    const colsToIncludeCopy: string[] = [];
    colsToInclude.forEach(e => colsToIncludeCopy.push(e));
    return (
      colsToIncludeCopy.sort().join("\n") === allColNames.sort().join("\n")
    );
  });
  // const allCols: (TableDownloadWidgetColumnSchema & { location?: string[] })[] = (() => {
  //   const result: (TableDownloadWidgetColumnSchema & { location?: string[] })[] = [];
  //   file.schema.forEach((column) => {
  //     if (!(column.type === "json" && column.jsonSubCols)) result.push(column);
  //     else {
  //       column.jsonSubCols.forEach((subColumn) => result.push(subColumn));
  //     }
  //   });
  //   return result;
  // })();

  let detailsOpen = $state(false);
  let selectedTab = $state(file.exportTypes[0]);
  // let jsonIndent = $state("  ");
  let jsonConfig = $state({
    pretty: true,
    indent: "  ",
    singleColumn: false,
  });

  // let jsonData = $derived.by(() => {
  //   if (!file.exportTypes.includes("json")) return null;
  //   let result = "[\n";
  //   file.data.forEach((obj) => {
  //     let str = `${jsonConfig.indent}{\n`;
  //     file.schema.forEach((column) => {
  //       if (colsToInclude.includes(column.name))
  //         str += `${jsonConfig.indent}${jsonConfig.indent}"${column.name}": "${obj[column.name]}",\n`;
  //       if (
  //         column.type === "json" &&
  //         column.jsonSubCols &&
  //         column.jsonSubCols.some((subCol) =>
  //           colsToInclude.includes(subCol.name),
  //         )
  //       ) {
  //         str += `${jsonConfig.indent}${jsonConfig.indent}"${column.name}": {\n`;
  //         column.jsonSubCols.forEach(subColumn => {
  //           if (colsToInclude.includes(subColumn.name))
  //             str += `${jsonConfig.indent}${jsonConfig.indent}${jsonConfig.indent}`
  //         });
  //         str += `${jsonConfig.indent}${jsonConfig.indent}},\n`;
  //       }
  //     });
  //     str += `${jsonConfig.indent}},\n`;
  //     result += str;
  //   });
  //   result += "]";
  //   return result;
  // });
  let filteredData: any[] = $derived.by(() => {
    const result: any[] = [];
    // if (colsToInclude.length === 1 && jsonConfig.singleColumn) {
    // } else {
    file.data.forEach(inRow => {
      const outRow: any = {};
      colsToInclude.forEach(colName => {
        outRow[colName] = inRow[colName];
      });
      result.push(outRow);
    });
    // }
    return result;
  });
  let jsonData: string = $derived.by(() => {
    if (colsToInclude.length === 1 && jsonConfig.singleColumn)
      return JSON.stringify(
        filteredData.map(e => e[colsToInclude[0]]),
        undefined,
        jsonConfig.pretty ? jsonConfig.indent : undefined
      );
    return JSON.stringify(
      filteredData,
      undefined,
      jsonConfig.pretty ? jsonConfig.indent : undefined
    );
  });
  let jsonPreview: string = $derived.by(() => {
    const oneItem = JSON.stringify(
      filteredData[0],
      undefined,
      jsonConfig.pretty ? jsonConfig.indent : undefined
    );
    const numLines = (oneItem?.match(/\n/g)?.length || 0) + 1;
    const linesToShow = Math.max(Math.round(numLines), 10);
    const newLines = [...jsonData.matchAll(/\n/g)];
    let result = jsonData.slice(0, newLines[linesToShow]?.index);
    if (result !== jsonData) result += `\n\n...`;
    return result;
  });
</script>

<div class="border w-160 rounded-lg bg-card text-card-foreground shadow-sm">
  <h2 class="px-2 py-1 font-bold text-xl border-b">Download: “{file.name}”</h2>
  <div class="p-2 border-b">
    <details bind:open={detailsOpen}>
      <summary class="cursor-default">
        {#if allColsIncluded}
          Include all columns
        {:else if detailsOpen}
          Columns to include:
        {:else if colsToInclude.length === 0}
          No columns selected
        {:else}
          Include {@html colsToInclude
            .map(e => `<span class="text-sm font-mono">${e}</span>`)
            .join(", ")}
        {/if}
      </summary>
      <ul>
        {#each file.schema as column}
          <li>
            <label for="{idid}-includeCol-{column.name}">
              <span class="w-4 inline-block">
                <!-- {#if !(column.type === "json" && column.jsonSubCols)} -->
                <input
                  type="checkbox"
                  name="{idid}-colsToInclude"
                  id="{idid}-includeCol-{column.name}"
                  value={column.name}
                  bind:group={colsToInclude}
                />
                <!-- {:else}
                  <input
                    class="pointer-events-none opacity-35"
                    type="checkbox"
                  />
                {/if} -->
              </span>
              {column.name}
              <span class="font-mono text-xs text-gray-400">
                {column.type}
              </span>
              <span class="italic text-gray-600 text-sm">
                {column.desc}
              </span>
              <!-- {#if column.type === "json" && column.jsonSubCols}
                <ul class="pl-4">
                  {#each column.jsonSubCols as subColumn}
                    <li>
                      <label for="{idid}-includeCol-{subColumn.name}">
                        <input
                          type="checkbox"
                          name="{idid}-colsToInclude"
                          id="{idid}-includeCol-{subColumn.name}"
                          value={subColumn.name}
                          bind:group={colsToInclude}
                        />
                        {subColumn.name}
                        <span class="font-mono text-xs text-gray-400">
                          {subColumn.type}
                        </span>
                        <span class="italic text-gray-600 text-sm">
                          {subColumn.desc}
                        </span>
                      </label>
                    </li>
                  {/each}
                </ul>
              {/if} -->
            </label>
          </li>
        {/each}
      </ul>
      <div class="text-sm flex flex-row gap-2 mt-1">
        <!-- TODO: buttons sometimes don't work? -->
        <Button
          size="sm"
          variant="outline"
          onclick={() => (colsToInclude = allColNames)}>Select all</Button
        >
        <Button
          size="sm"
          variant="outline"
          onclick={() => (colsToInclude.length = 0)}>Deselect all</Button
        >
        <Button
          size="sm"
          variant="outline"
          onclick={() => {
            colsToInclude.length = 0;
            allCols.forEach(e => {
              if (e.includeByDefault !== false) colsToInclude.push(e.name);
            });
          }}>Reset selection</Button
        >
      </div>
    </details>
  </div>
  <div class="p-2 border-b flex flex-col gap-2">
    <!-- <TabBar tabs={file.exportTypes} bind:selectedTab /> -->

    <Tabs.Root value="json">
      <Tabs.List class="self-stretch w-full justify-start">
        {#each file.exportTypes as exportType}
          <Tabs.Trigger value={exportType}>{exportType}</Tabs.Trigger>
        {/each}
      </Tabs.List>
      {#if file.exportTypes.includes("json")}
        <Tabs.Content value="json" class="flex flex-col gap-2">
          <div class="flex flex-row gap-6">
            <div class="flex flex-row items-center gap-2">
              <Checkbox
                name="{idid}-jsonPrettyCheckbox"
                id="{idid}-jsonPrettyCheckbox"
                bind:checked={jsonConfig.pretty}
              />
              <Label for="{idid}-jsonPrettyCheckbox">Pretty</Label>
            </div>
            {#if jsonConfig.pretty}
              <label for="{idid}-jsonIndentSelect">
                Indent:
                <span class="inline-flex">
                  <SingleSelect
                    size="sm"
                    bind:value={jsonConfig.indent}
                    options={[
                      { value: "  ", label: "2" },
                      { value: "    ", label: "4" },
                      { value: "\t", label: "Tab" },
                    ]}
                  />
                </span>
              </label>
            {:else}
              <span class="invisible">
                <SingleSelect size="sm" options={[]} />
              </span>
            {/if}
            {#if colsToInclude.length === 1}
              <div class="flex flex-row gap-2 items-center">
                <Checkbox
                  name="{idid}-jsonSingleColumnCheckbox"
                  id="{idid}-jsonSingleColumnCheckbox"
                  bind:checked={jsonConfig.singleColumn}
                />
                <Label for="{idid}-jsonSingleColumnCheckbox">
                  Single-column array
                </Label>
              </div>
            {/if}
          </div>
          <div class="flex flex-row gap-2">
            <Button size="sm" variant="default"
              >Download <code>.json</code></Button
            >
            <Button size="sm" variant="secondary">Copy</Button>
            <Button size="sm" variant="secondary">Add to zip</Button>

            <Dialog.Root>
              <Dialog.Trigger>
                {#snippet child({ props })}
                  <Button {...props} size="sm" variant="secondary"
                    >Preview</Button
                  >
                {/snippet}
              </Dialog.Trigger>
              <Dialog.Content>
                <Dialog.Header>
                  <Dialog.Title>Full JSON data</Dialog.Title>
                </Dialog.Header>
                <div
                  class="bg-secondary text-secondary-foreground p-2 overflow-x-scroll rounded-md overflow-scroll"
                >
                  <!-- TODO: ideally this code box would scroll rather than the element in the modal -->
                  <!-- <h3 class="font-bold uppercase text-xs mb-2 text-gray-600"> -->
                  {#if jsonConfig.pretty}
                    <pre class="font-mono">{jsonData}</pre>
                  {:else}
                    <div class="font-mono">{jsonData}</div>
                  {/if}
                </div>
              </Dialog.Content>
            </Dialog.Root>

            <!-- <Button
          variant="secondary"
          onclick={() => {
            modal.open("Full JSON data", fullJsonModal);
          }}>Preview</Button
        >
        {#snippet fullJsonModal()}
          <div
            class="bg-gray-100 p-2 overflow-x-scroll rounded-md overflow-scroll"
          >
            <!- TODO: ideally this code box would scroll rather than the element in the modal ->
            <!- <h3 class="font-bold uppercase text-xs mb-2 text-gray-600"> ->
            {#if jsonConfig.pretty}
              <pre class="font-mono">{jsonData}</pre>
            {:else}
              <div class="font-mono">{jsonData}</div>
            {/if}
          </div>
        {/snippet} -->
          </div>
          <div
            class="bg-secondary text-secondary-foreground p-2 overflow-x-scroll rounded-md"
          >
            <h3
              class="font-bold uppercase text-xs mb-2 text-card-foreground/60"
            >
              Preview
            </h3>
            {#if jsonConfig.pretty}
              <pre class="font-mono">{jsonPreview}</pre>
            {:else}
              <div class="font-mono">{jsonData}</div>
            {/if}
          </div>
        </Tabs.Content>
      {/if}
    </Tabs.Root>
  </div>
  <!-- <div class="p-2 border-b flex flex-col gap-2"></div> -->
  <div class="px-2 flex flex-row gap-2 items-start">
    <div class="h-6 flex place-items-center">
      <FileArchive size={16} />
    </div>
    <p>Zip</p>
  </div>
</div>

<style>
  /* label:has(input:checked) {

  } */
</style>
