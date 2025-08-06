// libraries
import type { FieldValues } from 'react-hook-form';
import { TextArea as BPTextArea } from '@blueprintjs/core';
// components
import FormControl from 'components/shared/Form/FormControl';
// types
import type { FormFieldProps } from 'types/form';

const DEFAULT_TEXTAREA_ROWS = 5;

const TextArea = <TFieldValues extends FieldValues>({
  name,
  className,
  disabled,
  label,
  placeholder,
  rows = DEFAULT_TEXTAREA_ROWS,
}: FormFieldProps<TFieldValues>) => (
  <FormControl className={className} label={label} name={name}>
    {({ field, intent }) => (
      <BPTextArea
        {...field}
        className="textarea"
        disabled={disabled}
        intent={intent}
        placeholder={placeholder}
        rows={rows}
      />
    )}
  </FormControl>
  );

export default TextArea;
