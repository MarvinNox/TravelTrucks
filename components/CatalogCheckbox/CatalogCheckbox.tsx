"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import {
  Coffee,
  Grid3x3,
  LayoutGrid,
  LayoutPanelLeft,
  Cog,
  Monitor,
  ShowerHead,
  Wind,
} from "lucide-react";
import { useState } from "react";

const iconMap = {
  ac: Wind,
  automatic: Cog,
  kitchen: Coffee,
  tv: Monitor,
  bathroom: ShowerHead,
  van: LayoutPanelLeft,
  full: LayoutGrid,
  alcove: Grid3x3,
} as const;

type IconKey = keyof typeof iconMap;

interface CustomCheckboxProps {
  id: IconKey;
  label: string;
}

export default function CatalogCheckbox({ id, label }: CustomCheckboxProps) {
  const IconComponent = iconMap[id];

  const [checked, setChecked] = useState<boolean>(false);

  const handleChange = (checked: boolean | "indeterminate" | undefined) => {
    if (typeof checked === "boolean") {
      setChecked(checked);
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
