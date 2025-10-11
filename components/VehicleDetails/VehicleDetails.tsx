import { Camper } from '@/types/camper';
import { FieldSeparator } from '../ui/field';

interface CategoriesListProps {
  data: Camper;
  className?: string;
}

export default function VehicleDetails({
  className,
  data: { form, length, width, height, tank, consumption },
}: CategoriesListProps) {
  return (
    <div className={`flex flex-col gap-6 ${className ?? ''}`}>
      <h3 className={'text-x font-semibold text-[var(--main)]'}>Vehicle details</h3>
      <FieldSeparator />
      <div className={'flex flex-col gap-4 text-base font-medium text-[var(--main)]'}>
        <p className="flex justify-between">
          Form<span>{form}</span>
        </p>
        <p className="flex justify-between">
          Length<span>{length}</span>
        </p>
        <p className="flex justify-between">
          Width<span>{width}</span>
        </p>
        <p className="flex justify-between">
          Height<span>{height}</span>
        </p>
        <p className="flex justify-between">
          Tank<span>{tank}</span>
        </p>
        <p className="flex justify-between">
          Consumption<span>{consumption}</span>
        </p>
      </div>
    </div>
  );
}
