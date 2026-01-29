// DatePicker code examples

export const datePickerExamples = {
  default: `import DatePicker from 'components/date_picker/DatePicker';

function Example() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePicker
      value={date}
      onChange={setDate}
      placeholder="Select date"
    />
  );
}`,

  withValue: `import DatePicker from 'components/date_picker/DatePicker';

function Example() {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <DatePicker
      value={date}
      onChange={setDate}
    />
  );
}`,

  withMinMax: `import DatePicker from 'components/date_picker/DatePicker';

function Example() {
  const [date, setDate] = useState<Date | null>(null);
  const today = new Date();
  const maxDate = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate());

  return (
    <DatePicker
      value={date}
      onChange={setDate}
      minDate={today}
      maxDate={maxDate}
      placeholder="Select future date"
    />
  );
}`,

  disabled: `import DatePicker from 'components/date_picker/DatePicker';

function Example() {
  return (
    <DatePicker
      value={new Date()}
      disabled
    />
  );
}`,

  customFormat: `import DatePicker from 'components/date_picker/DatePicker';

function Example() {
  const [date, setDate] = useState<Date | null>(new Date());

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

  return (
    <DatePicker
      value={date}
      onChange={setDate}
      formatDate={formatDate}
    />
  );
}`,

  noClear: `import DatePicker from 'components/date_picker/DatePicker';

function Example() {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <DatePicker
      value={date}
      onChange={setDate}
      showClearButton={false}
    />
  );
}`,
};
