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
import { Map } from "lucide-react";
import { useState } from "react";

export default function SidebarNotes() {
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className={"w-full"}>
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
                placeholder="Kyiv, Ukraine"
                onChange={(e) => setHasValue(e.target.value.length > 0)}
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
            <CatalogCheckbox id="ac" label="AC" />
            <CatalogCheckbox id="automatic" label="Automatic" />
            <CatalogCheckbox id="kitchen" label="Kitchen" />
            <CatalogCheckbox id="tv" label="TV" />
            <CatalogCheckbox id="bathroom" label="Bathroom" />
          </div>
        </FieldGroup>

        <FieldGroup className="flex">
          <FieldDescription className="font-semibold text-[20px] text-[var(--main)] mb-2">
            Vehicle type
          </FieldDescription>
          <FieldSeparator />
          <div className="flex flex-row flex-wrap gap-3">
            <CatalogCheckbox id="van" label="Van" />
            <CatalogCheckbox id="full" label="Full" />
            <CatalogCheckbox id="alcove" label="Alcove" />
          </div>
        </FieldGroup>
        <FieldGroup className="mt-7">
          <Field>
            <Button variant={"default"} className="max-w-[166px]">
              Search
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}
