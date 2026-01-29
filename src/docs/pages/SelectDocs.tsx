// Select component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import { Select, Combobox, MultiSelect } from "components/select";
import ComponentPreview from "../components/ComponentPreview";
import { selectExamples, comboboxExamples, multiSelectExamples } from "../code-examples/select";

const countryOptions = [
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
];

const manyCountryOptions = [
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "es", label: "Spain" },
  { value: "it", label: "Italy" },
  { value: "nl", label: "Netherlands" },
  { value: "be", label: "Belgium" },
  { value: "se", label: "Sweden" },
  { value: "no", label: "Norway" },
];

const statusOptions = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "archived", label: "Archived", disabled: true },
];

function SelectDocs() {
  return (
    <div>
      <Text h1>Select Components</Text>
      <Description>
        A family of select components for different use cases. All built on Radix UI
        for full keyboard navigation and accessibility.
      </Description>

      {/* --- Component Overview --- */}
      <Section>
        <Text h2>Component Overview</Text>
        <OverviewGrid>
          <OverviewCard>
            <Text h3>Select</Text>
            <Text color="sysTextSecondary">
              Simple dropdown for picking from a short list. No search.
            </Text>
          </OverviewCard>
          <OverviewCard>
            <Text h3>Combobox</Text>
            <Text color="sysTextSecondary">
              Searchable dropdown for finding items in a long list.
            </Text>
          </OverviewCard>
          <OverviewCard>
            <Text h3>MultiSelect</Text>
            <Text color="sysTextSecondary">
              Select multiple items displayed as removable tags.
            </Text>
          </OverviewCard>
        </OverviewGrid>
      </Section>

      {/* --- Select --- */}
      <Section>
        <Text h2>Select</Text>
        <Text color="sysTextSecondary">
          Basic dropdown for simple selections from a short list.
        </Text>
      </Section>

      <ComponentPreview title="Basic usage" code={selectExamples.basic}>
        <InputWrapper>
          <Select
            options={countryOptions}
            placeholder="Select a country"
            onValueChange={(value) => console.log(value)}
          />
        </InputWrapper>
      </ComponentPreview>

      <ComponentPreview title="Error state" code={selectExamples.error}>
        <InputWrapper>
          <Select options={countryOptions} error placeholder="Invalid selection" />
        </InputWrapper>
      </ComponentPreview>

      <ComponentPreview title="Disabled" code={selectExamples.disabled}>
        <InputWrapper>
          <Select options={countryOptions} disabled placeholder="Disabled" />
        </InputWrapper>
      </ComponentPreview>

      <ComponentPreview title="With disabled option" code={selectExamples.disabledOptions}>
        <InputWrapper>
          <Select options={statusOptions} placeholder="Select status" />
        </InputWrapper>
      </ComponentPreview>

      {/* --- Combobox --- */}
      <Section>
        <Text h2>Combobox</Text>
        <Text color="sysTextSecondary">
          Searchable single-select for finding items in longer lists.
        </Text>
      </Section>

      <ComponentPreview title="Basic usage" code={comboboxExamples.basic}>
        <InputWrapper>
          <Combobox
            options={manyCountryOptions}
            placeholder="Search countries..."
            onValueChange={(value) => console.log(value)}
          />
        </InputWrapper>
      </ComponentPreview>

      {/* --- MultiSelect --- */}
      <Section>
        <Text h2>MultiSelect</Text>
        <Text color="sysTextSecondary">
          Select multiple items displayed as removable tags.
        </Text>
      </Section>

      <ComponentPreview title="Basic usage" code={multiSelectExamples.basic}>
        <InputWrapper>
          <MultiSelect
            options={countryOptions}
            placeholder="Select countries"
            onValueChange={(values) => console.log(values)}
          />
        </InputWrapper>
      </ComponentPreview>

      <ComponentPreview title="With search" code={multiSelectExamples.searchable}>
        <InputWrapper>
          <MultiSelect
            searchable
            options={manyCountryOptions}
            placeholder="Search and select countries..."
            onValueChange={(values) => console.log(values)}
          />
        </InputWrapper>
      </ComponentPreview>

      <ComponentPreview title="With max selections" code={multiSelectExamples.maxSelections}>
        <InputWrapper>
          <MultiSelect
            options={manyCountryOptions}
            maxSelections={3}
            placeholder="Select up to 3 countries"
          />
        </InputWrapper>
      </ComponentPreview>
    </div>
  );
}

export default SelectDocs;

// --- Styled Components ---

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 600,
  lineHeight: "170%",
}));

const Section = styled.section({
  marginTop: 48,
  marginBottom: 24,

  "& h2": {
    marginBottom: 8,
  },
});

const InputWrapper = styled.div({
  width: 240,
});

const OverviewGrid = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 16,
  marginTop: 16,
});

const OverviewCard = styled.div(({ theme }) => ({
  padding: 16,
  borderRadius: 8,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  backgroundColor: theme.colors.sysBackgroundAlternative,

  "& h3": {
    marginBottom: 8,
  },
}));
