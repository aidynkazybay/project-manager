// libraries
import type { FieldValues } from 'react-hook-form';
import { InputGroup } from '@blueprintjs/core';
// components
import FormControl from 'components/shared/Form/FormControl';
// types
import type { FormFieldProps } from 'types/form';

const TextInput = <TFieldValues extends FieldValues>({
  name,
  className,
  disabled,
  label,
  placeholder,
}: FormFieldProps<TFieldValues>) => (
  <FormControl className={className} label={label} name={name}>
    {({ field: { value, ref, ...rest }, intent }) => (
      <InputGroup
        {...rest}
        className="input-group"
        disabled={disabled}
        inputClassName="input"
        inputRef={ref}
        intent={intent}
        placeholder={placeholder}
        value={value ?? ''}
      />
    )}
  </FormControl>
  );

export default TextInput;
