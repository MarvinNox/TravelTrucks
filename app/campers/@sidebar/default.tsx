"use client";
import CatalogCheckbox from "@/components/CatalogCheckbox/CatalogCheckbox";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCamperStore } from "@/lib/store/camperStore";
import { IconKey } from "@/types/camper";
import { CircleX, Map } from "lucide-react";
import { useState } from "react";

export default function SidebarNotes() {
  const [location, setLocation] = useState("");
  const [hasValue, setHasValue] = useState(false);
  const [checkboxes, setCheckboxes] = useState<
    Partial<Record<IconKey, boolean>>
  >({});
  const { setFilters, setVisibleCount } = useCamperStore();

  const equipTags: IconKey[] = ["ac", "automatic", "kitchen", "tv", "bathroom"];
  const vehicleTags: IconKey[] = ["van", "full", "alcove"];

  const onCheckboxChange = (id: IconKey, checked: boolean) => {
    setCheckboxes((prev) => {
      if (vehicleTags.includes(id) && checked) {
        const newState = { ...prev };
        vehicleTags.forEach((tag) => {
          newState[tag] = tag === id;
        });
        return newState;
      } else {
        return { ...prev, [id]: checked };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const transmissionKey: IconKey = "automatic";

    const selectedKeys = (Object.keys(checkboxes) as IconKey[]).filter(
      (key) => checkboxes[key]
    );

    const formValue = selectedKeys.find((key) => vehicleTags.includes(key));
    const transmissionValue = selectedKeys.includes(transmissionKey)
      ? "automatic"
      : undefined;
    const otherFilters = selectedKeys.reduce((acc, key) => {
      if (key !== transmissionKey && !vehicleTags.includes(key)) {
        acc[key] = true;
      }
      return acc;
    }, {} as Record<string, boolean>);

    const result = {
      ...(location ? { location } : {}),
      ...(formValue ? { form: formValue } : {}),
      ...(transmissionValue ? { transmission: transmissionValue } : {}),
      ...otherFilters,
    };
    setVisibleCount(5);
    setFilters(result);
  };

  return (
    <form onSubmit={handleSubmit} className={"w-full"}>
      <FieldSet>
        <FieldGroup className={"mb-8"}>
          <Field>
            <FieldLabel
              htmlFor="location"
              className="font-normal text-[var(--gray)] text-base"
            >
              Location
            </FieldLabel>
            <div className="relative">
              <Input
                id="location"
                type="text"
                value={location}
                placeholder="Kyiv, Ukraine"
                onChange={(e) => {
                  setLocation(e.target.value);
                  setHasValue(e.target.value.length > 0);
                }}
                className={
                  "bg-[var(--inputs)] pl-12 text-[var(--main)] border-none placeholder:text-[var(--gray)] placeholder:text-base placeholder:font-normal"
                }
              />
              <Map
                size={20}
                stroke={hasValue ? "var(--main)" : "var(--gray)"}
                className={
                  "absolute left-4.5 top-1/2 -translate-y-1/2 transition-colors"
                }
              />
              <Button
                type="button"
                variant={"ghost"}
                className={`absolute right-0 top-1/2 -translate-y-1/2 transition-all ${
                  hasValue ? "cursor-pointer" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setLocation("");
                  setHasValue(false);
                }}
              >
                <CircleX stroke={hasValue ? "var(--main)" : "transparent"} />
              </Button>
            </div>
          </Field>
        </FieldGroup>
        <FieldGroup className="flex flex-wrap gap-4 w-full">
          <FieldLabel className="font-medium text-base text-[var(--text)] mb-2">
            Filters
          </FieldLabel>
          <FieldDescription className="font-semibold text-[20px] text-[var(--main)] mb-2">
            Vehicle equipment
          </FieldDescription>
          <FieldSeparator />
          <div className="flex flex-row flex-wrap gap-3">
            {equipTags.map((tag) => (
              <CatalogCheckbox
                key={tag}
                id={tag}
                label={tag.charAt(0).toUpperCase() + tag.slice(1)}
                checked={checkboxes[tag] || false}
                onChange={onCheckboxChange}
              />
            ))}
          </div>
        </FieldGroup>

        <FieldGroup className="flex">
          <FieldDescription className="font-semibold text-[20px] text-[var(--main)] mb-2">
            Vehicle type
          </FieldDescription>
          <FieldSeparator />
          <div className="flex flex-row flex-wrap gap-3">
            {vehicleTags.map((tag) => (
              <CatalogCheckbox
                key={tag}
                id={tag}
                label={tag.charAt(0).toUpperCase() + tag.slice(1)}
                checked={checkboxes[tag] || false}
                onChange={onCheckboxChange}
              />
            ))}
          </div>
        </FieldGroup>
        <FieldGroup className="mt-7">
          <Field>
            <Button
              type={"submit"}
              variant={"default"}
              className="max-w-[166px]"
            >
              Search
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
