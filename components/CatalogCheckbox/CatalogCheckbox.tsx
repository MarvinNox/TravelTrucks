"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { iconMap } from "@/constants/camper";
import { IconKey } from "@/types/camper";

interface CustomCheckboxProps {
  id: IconKey;
  label: string;
  checked: boolean;
  onChange: (id: IconKey, checked: boolean) => void;
}

export default function CatalogCheckbox({
  id,
  label,
  checked,
  onChange,
}: CustomCheckboxProps) {
  const IconComponent = iconMap[id];

  const handleChange = (checked: boolean | "indeterminate" | undefined) => {
    if (typeof checked === "boolean") {
      onChange(id, checked);
    }
  };

  return (
    <Field className="w-[112px]">
      <label
        htmlFor={id}
        className={`flex flex-col items-center justify-center w-[112px] h-[96px] border rounded-[12px] cursor-pointer select-none
          ${checked ? "border-[var(--button)]" : "border-[var(--gray-light)]"}`}
      >
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={handleChange}
          className="hidden"
        />
        <IconComponent
          className={`w-8 h-8 mb-2 ${
            checked ? "text-[var(--button)]" : "text-[var(--main)]"
          }`}
        />
        <span
          className={`text-sm font-medium ${
            checked ? "text-[var(--button)]" : "text-[var(--main)]"
          }`}
        >
          {label}
        </span>
      </label>
    </Field>
  );
}
