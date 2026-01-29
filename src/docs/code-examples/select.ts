// Code examples for Select component documentation

export const selectExamples = {
  basic: `import { Select } from "components/select";

const options = [
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
];

<Select
  options={options}
  placeholder="Select a country"
  onValueChange={(value) => console.log(value)}
/>`,

  error: `<Select
  options={options}
  error
  placeholder="Invalid selection"
/>`,

  disabled: `<Select
  options={options}
  disabled
  placeholder="Disabled"
/>`,

  disabledOptions: `const options = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "archived", label: "Archived", disabled: true },
];

<Select options={options} placeholder="Select status" />`,
};

export const comboboxExamples = {
  basic: `import { Combobox } from "components/select";

const countries = [
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "es", label: "Spain" },
  { value: "it", label: "Italy" },
];

<Combobox
  options={countries}
  placeholder="Search countries..."
  onValueChange={(value) => console.log(value)}
/>`,
};

export const multiSelectExamples = {
  basic: `import { MultiSelect } from "components/select";

const options = [
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
];

<MultiSelect
  options={options}
  placeholder="Select countries"
  onValueChange={(values) => console.log(values)}
/>`,

  searchable: `<MultiSelect
  searchable
  options={options}
  placeholder="Search and select countries..."
  onValueChange={(values) => console.log(values)}
/>`,

  maxSelections: `<MultiSelect
  options={options}
  maxSelections={3}
  placeholder="Select up to 3 countries"
/>`,
};
