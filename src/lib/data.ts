import type { TableDownloadWidgetFile } from "./components/ui/table-download-widget";

export const tableForDownload: TableDownloadWidgetFile = {
  name: "locales",
  exportTypes: ["json", "ts", "csv", "tabular"],
  schema: [
    {
      name: "code",
      type: "string",
      desc: "Locale code, like “en-US”"
    },
    {
      name: "name",
      type: "string",
      desc: "Formatted name, like “English (United States)”"
    },
    {
      name: "language_name",
      type: "string",
      desc: "Name of the language",
      includeByDefault: false
    },
    {
      name: "language_code",
      type: "string",
      desc: "ISO 639-1 language code",
      includeByDefault: false
    },
    {
      name: "country_name",
      type: "string",
      desc: "Name of the country",
      includeByDefault: false
    },
    {
      name: "country_code",
      type: "string",
      desc: "ISO 3166-1 alpha-2 country code",
      includeByDefault: false
    },
    {
      name: "country_flag",
      type: "string",
      desc: "Emoji flag of the country",
      includeByDefault: false
    }
  ],
  data: [
    {
      code: "af-ZA",
      name: "Afrikaans (South Africa)",
      language_name: "Afrikaans",
      language_code: "af",
      country_name: "South Africa",
      country_code: "ZA",
      country_flag: "🇿🇦"
    },
    {
      code: "sq-AL",
      name: "Albanian (Albania)",
      language_name: "Albanian",
      language_code: "sq",
      country_name: "Albania",
      country_code: "AL",
      country_flag: "🇦🇱"
    },
    {
      code: "ar-DZ",
      name: "Arabic (Algeria)",
      language_name: "Arabic",
      language_code: "ar",
      country_name: "Algeria",
      country_code: "DZ",
      country_flag: "🇩🇿"
    },
    {
      code: "ar-BH",
      name: "Arabic (Bahrain)",
      language_name: "Arabic",
      language_code: "ar",
      country_name: "Bahrain",
      country_code: "BH",
      country_flag: "🇧🇭"
    },
    {
      code: "ar-EG",
      name: "Arabic (Egypt)",
      language_name: "Arabic",
      language_code: "ar",
      country_name: "Egypt",
      country_code: "EG",
      country_flag: "🇪🇬"
    }
  ]
}
