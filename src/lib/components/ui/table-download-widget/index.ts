import Root, {
	type TableDownloadWidgetDatatype,
	type TableDownloadWidgetColumnSchema,
	type TableDownloadWidgetFile
} from '$lib/components/ui/table-download-widget/table-download-widget.svelte';

export { Root as TableDownloadWidget };

export namespace TableDownloadWidget {
	export type Datatype = TableDownloadWidgetDatatype;
	export type ColumnSchema = TableDownloadWidgetColumnSchema;
	export type File = TableDownloadWidgetFile;
}
