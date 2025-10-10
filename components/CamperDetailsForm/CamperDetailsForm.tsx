"use client";

import { Input } from "@/components/ui/input";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

export default function CamperDetailsForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      booking: formData.get("booking")?.toString() || "",
      comment: formData.get("comment")?.toString() || "",
    };
    formRef.current.reset();
    console.log("Form data:", data);
  };
  return (
    <form ref={formRef} onSubmit={handleSubmit} className="w-full">
      <FieldSet>
        <FieldLegend>Book your campervan now</FieldLegend>
        <FieldDescription>
          Stay connected! We are always ready to help you.
        </FieldDescription>
        <FieldGroup>
          <Field>
            <Input
              id="name"
              name="name"
              required
              placeholder="Name*"
              className="bg-[var(--inputs)] border-none min-h-[60px] rounded-[12px]"
            />
          </Field>
          <Field>
            <Input
              id="email"
              name="email"
              required
              type="email"
              placeholder="Email*"
              className="bg-[var(--inputs)] border-none min-h-[60px] rounded-[12px]"
            />
          </Field>
          <Field>
            <Input
              id="booking"
              name="booking"
              required
              placeholder="Booking date*"
              className="bg-[var(--inputs)] border-none min-h-[60px] rounded-[12px]"
            />
          </Field>
          <Field>
            <Input
              id="comment"
              name="comment"
              placeholder="Comment*"
              className="resize-none min-h-[118px] bg-[var(--inputs)] border-none rounded-[12px]"
            />
          </Field>
          <Field>
            <Button type="submit" variant={"default"} className="">
              Send
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
