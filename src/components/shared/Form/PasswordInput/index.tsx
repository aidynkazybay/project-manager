// libraries
import { useState } from 'react';
import type { FieldValues } from 'react-hook-form';
import { InputGroup } from '@blueprintjs/core';
// components
import FormControl from 'components/shared/Form/FormControl';
// static
import EyeOff from 'assets/icons/eye_off.svg?react';
import EyeOpen from 'assets/icons/eye_open.svg?react';
// types
import type { FormFieldProps } from 'types/form';

const PasswordInput = <TFieldValues extends FieldValues>({
  name,
  className,
  disabled,
  label,
  placeholder,
}: FormFieldProps<TFieldValues>) => {
  const [isVisible, setIsVisible] = useState(false);

  const Icon = isVisible ? EyeOpen : EyeOff;

  const inputType = isVisible ? 'text' : 'password';

  const toggleVisibility = () => setIsVisible((prev) => !prev);

  const renderToggleBtn = () => (
    <button
      className="input-toggle-btn"
      onClick={toggleVisibility}
      tabIndex={0}
      type="button"
    >
      <Icon className="input-toggle-btn-icon" />
    </button>
  );

  return (
    <FormControl className={className} label={label} name={name}>
      {({ field: { value, ref, ...rest }, intent }) => (
        <InputGroup
          {...rest}
          className="input-group"
          disabled={disabled}
          inputClassName="input password-input"
          inputRef={ref}
          intent={intent}
          placeholder={placeholder}
          rightElement={renderToggleBtn()}
          type={inputType}
          value={value ?? ''}
        />
      )}
    </FormControl>
  );
};

export default PasswordInput;
