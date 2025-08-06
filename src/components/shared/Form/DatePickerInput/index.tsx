// libraries
import type { FieldValues } from 'react-hook-form';
import { DateInput } from '@blueprintjs/datetime';
import clsx from 'clsx';
import { ru } from 'date-fns/locale';
// components
import FormControl from 'components/shared/Form/FormControl';
// config
import { POPOVER_PROPS } from 'components/shared/Form/DatePickerInput/config';
// helpers
import { formatDate, parseDate } from 'helpers/date';
// types
import type { FormFieldProps } from 'types/form';

const DatePickerInput = <TFieldValues extends FieldValues>({
  name,
  className,
  disabled,
  label,
  minDate,
  placeholder,
}: FormFieldProps<TFieldValues>) => (
  <FormControl className={className} label={label} name={name}>
    {({ field: { id, value, onChange }, intent }) => {
      const inputMods = {
        error: intent === 'danger',
      };

      return (
        <DateInput
          canClearSelection
          closeOnSelection
          disabled={disabled}
          formatDate={formatDate}
          inputProps={{
            id,
            className: 'input-group',
            inputClassName: clsx('input', inputMods),
            name,
            readOnly: true,
          }}
          locale={ru}
          minDate={minDate}
          onChange={onChange}
          parseDate={parseDate}
          placeholder={placeholder}
          popoverProps={POPOVER_PROPS}
          value={value}
        />
      );
    }}
  </FormControl>
  );

export default DatePickerInput;
