'use client';

import { Input } from '@/components/ui/input';
import { Field, FieldDescription, FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { CalendarIcon, CircleCheckBig } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';

export default function CamperDetailsForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [date, setDate] = useState<Date | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get('name')?.toString() || '',
      email: formData.get('email')?.toString() || '',
      booking: formData.get('booking')?.toString() || '',
      comment: formData.get('comment')?.toString() || '',
    };
    formRef.current.reset();

    toast('Your booking succesful!', {
      icon: <CircleCheckBig size={20} stroke="var(--button)" />,
      description: 'We will contact you soon. Thanks!',
      descriptionClassName: '!text-gray-500',
      actionButtonStyle: {
        backgroundColor: 'var(--button)',
        borderRadius: '50px',
        paddingInline: '12px',
      },
      position: 'top-center',
      duration: 5000,
      action: {
        label: 'Close',
        onClick: () => console.log('Form data:', data),
      },
    });
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="text-red w-full">
      <FieldSet>
        <FieldLegend>Book your campervan now</FieldLegend>
        <FieldDescription>Stay connected! We are always ready to help you.</FieldDescription>
        <FieldGroup>
          <Field>
            <Input
              id="name"
              name="name"
              required
              placeholder="Name*"
              className="min-h-[60px] rounded-[12px] border-none bg-[var(--inputs)]"
            />
          </Field>
          <Field>
            <Input
              id="email"
              name="email"
              required
              type="email"
              placeholder="Email*"
              className="min-h-[60px] rounded-[12px] border-none bg-[var(--inputs)]"
            />
          </Field>
          <Field>
            <input type="hidden" name="booking" value={date ? date.toISOString() : ''} />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="booking"
                  data-empty={!date}
                  className="data-[empty=true]:text-muted-foreground min-h-[60px] w-auto justify-start rounded-[12px] border-none bg-[var(--inputs)] text-left font-normal hover:scale-none"
                >
                  <CalendarIcon />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-[6px] border border-[var(--text)]"
                />
              </PopoverContent>
            </Popover>
          </Field>
          <Field>
            <Input
              id="comment"
              name="comment"
              placeholder="Comment*"
              className="min-h-[118px] resize-none rounded-[12px] border-none bg-[var(--inputs)]"
            />
          </Field>
          <Field>
            <Button type="submit" variant={'default'} className="!mx-auto max-w-40">
              Send
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
