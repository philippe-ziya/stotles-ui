// DatePicker component documentation

import { useState } from "react";
import styled from "@emotion/styled";
import { Text, Flex } from "styles/utility-components";
import DatePicker from "components/date_picker/DatePicker";
import ComponentPreview from "../components/ComponentPreview";
import { datePickerExamples } from "../code-examples/date-picker";

function DatePickerDocs() {
  const [date1, setDate1] = useState<Date | null>(null);
  const [date2, setDate2] = useState<Date | null>(new Date());
  const [date3, setDate3] = useState<Date | null>(null);
  const [date4, setDate4] = useState<Date | null>(new Date());
  const [date5, setDate5] = useState<Date | null>(new Date());

  const today = new Date();
  const maxDate = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate());

  const customFormatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  return (
    <div>
      <Text h1>DatePicker</Text>
      <Description>
        A date picker component that allows users to select a date from a calendar popup.
        It supports minimum/maximum dates, custom formatting, and keyboard navigation.
      </Description>

      <ComponentPreview title="Default" code={datePickerExamples.default}>
        <DatePicker value={date1} onChange={setDate1} placeholder="Select date" style={{ width: 240 }} />
      </ComponentPreview>

      <ComponentPreview title="With Value" code={datePickerExamples.withValue}>
        <DatePicker value={date2} onChange={setDate2} style={{ width: 240 }} />
      </ComponentPreview>

      <Section>
        <Text h2>Date Constraints</Text>
        <Text color="sysTextSecondary">
          Use minDate and maxDate props to restrict selectable dates.
        </Text>
      </Section>

      <ComponentPreview title="Min/Max Dates" code={datePickerExamples.withMinMax}>
        <DatePicker
          value={date3}
          onChange={setDate3}
          minDate={today}
          maxDate={maxDate}
          placeholder="Select future date"
          style={{ width: 240 }}
        />
      </ComponentPreview>

      <Section>
        <Text h2>States</Text>
        <Text color="sysTextSecondary">
          The date picker can be disabled to prevent interaction.
        </Text>
      </Section>

      <ComponentPreview title="Disabled" code={datePickerExamples.disabled}>
        <DatePicker value={new Date()} disabled style={{ width: 240 }} />
      </ComponentPreview>

      <Section>
        <Text h2>Custom Formatting</Text>
        <Text color="sysTextSecondary">
          Provide a custom formatDate function to change how the selected date is displayed.
        </Text>
      </Section>

      <ComponentPreview title="Custom Format" code={datePickerExamples.customFormat}>
        <DatePicker value={date4} onChange={setDate4} formatDate={customFormatDate} style={{ width: 240 }} />
      </ComponentPreview>

      <Section>
        <Text h2>Without Clear Button</Text>
        <Text color="sysTextSecondary">
          Hide the clear button when you always want a date to be selected.
        </Text>
      </Section>

      <ComponentPreview title="No Clear Button" code={datePickerExamples.noClear}>
        <DatePicker value={date5} onChange={setDate5} showClearButton={false} style={{ width: 240 }} />
      </ComponentPreview>
    </div>
  );
}

export default DatePickerDocs;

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
