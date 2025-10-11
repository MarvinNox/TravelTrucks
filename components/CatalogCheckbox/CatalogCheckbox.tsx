'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Field } from '@/components/ui/field';
import { iconMap } from '@/constants/camper';
import { IconKey } from '@/types/camper';

interface CustomCheckboxProps {
  id: IconKey;
  label: string;
  checked: boolean;
  onChange: (id: IconKey, checked: boolean) => void;
}

export default function CatalogCheckbox({ id, label, checked, onChange }: CustomCheckboxProps) {
  const IconComponent = iconMap[id];

  const handleChange = (checked: boolean | 'indeterminate' | undefined) => {
    if (typeof checked === 'boolean') {
      onChange(id, checked);
    }
  };

  return (
    <Field className="w-[112px]">
      <label
        htmlFor={id}
        className={`flex h-[96px] w-[112px] cursor-pointer flex-col items-center justify-center rounded-[12px] border transition-colors duration-300 select-none hover:scale-103 hover:border-[var(--button-hover)] active:scale-101 ${checked ? 'border-[var(--button)]' : 'border-[var(--gray-light)]'}`}
      >
        <Checkbox
          id={id}
          name="filter"
          checked={checked}
          onCheckedChange={handleChange}
          className="hidden"
        />
        <IconComponent
          className={`mb-2 h-8 w-8 ${checked ? 'text-[var(--button)]' : 'text-[var(--main)]'}`}
        />
        <span
          className={`text-sm font-medium ${
            checked ? 'text-[var(--button)]' : 'text-[var(--main)]'
          }`}
        >
          {label}
        </span>
      </label>
    </Field>
  );
}
