import { Camper } from "@/types/camper";
import {
  Coffee,
  Cog,
  Droplets,
  Fuel,
  Heater,
  Microwave,
  Radio,
  Refrigerator,
  ShowerHead,
  Wind,
} from "lucide-react";

interface CategoriesListProps {
  data: Camper;
  className?: string;
}

export default function CategoriesList({
  className,
  data: {
    transmission,
    AC,
    engine,
    kitchen,
    radio,
    microwave,
    refrigerator,
    water,
    gas,
    bathroom,
  },
}: CategoriesListProps) {
  return (
    <ul
      className={`flex flex-wrap gap-2 text-[var(--main)] font-medium text-[16px] text-center mb-6 ${
        className ?? ""
      }`}
    >
      {transmission == "automatic" && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Cog />
          Automatic
        </li>
      )}
      {AC && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Wind />
          AC
        </li>
      )}
      <li
        className={
          "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2 capitalize"
        }
      >
        <Fuel /> {engine}
      </li>
      {kitchen && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Coffee />
          Kitchen
        </li>
      )}
      {radio && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Radio />
          Radio
        </li>
      )}
      {bathroom && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <ShowerHead />
          Bathroom
        </li>
      )}
      {refrigerator && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Refrigerator />
          Refrigerator
        </li>
      )}
      {microwave && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Microwave />
          Microwave
        </li>
      )}
      {gas && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Heater />
          Gas
        </li>
      )}
      {water && (
        <li
          className={
            "rounded-[100px] py-4 px-4.5 bg-[var(--badges)] flex items-center gap-2"
          }
        >
          <Droplets />
          Water
        </li>
      )}
    </ul>
  );
}
