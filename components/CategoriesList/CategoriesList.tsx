import { Camper, Category } from "@/types/camper";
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

const commonItemStyles =
  "rounded-[100px] py-4 px-4.5 bg-gray-200 flex items-center gap-2";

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
  const categories = [
    transmission === "automatic" && { icon: <Cog />, label: "Automatic" },
    AC && { icon: <Wind />, label: "AC" },
    { icon: <Fuel />, label: engine, capitalize: true },
    kitchen && { icon: <Coffee />, label: "Kitchen" },
    radio && { icon: <Radio />, label: "Radio" },
    bathroom && { icon: <ShowerHead />, label: "Bathroom" },
    refrigerator && { icon: <Refrigerator />, label: "Refrigerator" },
    microwave && { icon: <Microwave />, label: "Microwave" },
    gas && { icon: <Heater />, label: "Gas" },
    water && { icon: <Droplets />, label: "Water" },
  ].filter(Boolean) as Category[];

  return (
    <ul
      className={`flex flex-wrap gap-2 text-[var(--main)] font-medium text-[16px] text-center mb-6 ${
        className ?? ""
      }`}
    >
      {categories.map(({ icon, label, capitalize }, idx) => (
        <li
          key={idx}
          className={`${commonItemStyles} ${capitalize ? "capitalize" : ""}`}
        >
          {icon}
          {label}
        </li>
      ))}
    </ul>
  );
}
