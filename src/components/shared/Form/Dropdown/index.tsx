// libraries
import type { FieldValues } from 'react-hook-form';
import { Select } from '@blueprintjs/select';
import clsx from 'clsx';
// components
import DropdownItemRenderer from 'components/shared/Form/Dropdown/ItemRenderer';
import DropdownTrigger from 'components/shared/Form/Dropdown/Trigger';
import FormControl from 'components/shared/Form/FormControl';
// types
import type { DropdownOption, FormFieldProps } from 'types/form';

const Dropdown = <TFieldValues extends FieldValues>({
  name,
  className,
  disabled,
  label,
  options,
  placeholder,
}: FormFieldProps<TFieldValues>) => (
  <FormControl className={className} label={label} name={name}>
    {({ field, intent }) => {
      const selected = options?.find((option) => option.value === field.value);
      const isError = intent === 'danger';

      return (
        <Select
          activeItem={selected}
          className={clsx('dropdown', { error: isError })}
          disabled={disabled}
          filterable={false}
          inputProps={{ id: field.id, name }}
          itemRenderer={DropdownItemRenderer}
          items={options}
          menuProps={{ className: 'dropdown-menu' }}
          onItemSelect={(item: DropdownOption) => field.onChange(item?.value)}
          placeholder={placeholder}
          popoverProps={{
            popoverClassName: 'dropdown-popover',
            minimal: true,
            matchTargetWidth: true,
          }}
        >
          <DropdownTrigger
            disabled={disabled}
            label={selected?.label}
            placeholder={placeholder}
          />
        </Select>
      );
    }}
  </FormControl>
  );

export default Dropdown;
