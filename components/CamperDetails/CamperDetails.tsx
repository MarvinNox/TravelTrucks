"use client";

import { Camper } from "@/types/camper";
import { Map, MoveLeft, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useCamperStore } from "@/lib/store/camperStore";
import Link from "next/link";

interface CamperDetailsProps {
  data: Camper;
}

export default function CamperDetails({ data: camper }: CamperDetailsProps) {
  const router = useRouter();
  const { setFilters } = useCamperStore();

  const handleBack = () => {
    setFilters({});
    router.replace("/campers");
  };

  return (
    <div className="flex flex-col items-left mb-15">
      <Button onClick={handleBack} variant={"outline"} className="w-48">
        <MoveLeft />
        Go back
      </Button>
      <h3 className={"font-semibold text-2xl text-[var(--main)] my-3"}>
        {camper.name}
      </h3>
      <div
        className={
          "flex items-center text-[var(--main)] font-normal text-[16px] gap-4 mb-4 unde"
        }
      >
        <Link
          href={`#reviews`}
          className="flex items-center gap-1 underline underline-offset-4"
        >
          <Star fill={"var(--rating)"} stroke="none" height={16} width={16} />
          {`${camper.rating} (${camper.reviews.length} Reviews)`}
        </Link>
        <span className="flex items-center gap-1">
          <Map fill={"none"} stroke="var(--main)" size={20} />
          {`${camper.location}`}
        </span>
      </div>
      <div className={"flex gap-3 items-center mb-7"}>
        <p
          className={"font-semibold text-2xl text-[var(--main)] tracking-wide"}
        >{`€${camper.price}.00`}</p>
      </div>
      <ul className="flex gap-12 mb-7">
        {camper.gallery.map((photo, i) => {
          return (
            <li key={`${camper.name}_photo_${i}`}>
              <div
                className={"relative overflow-hidden rounded-[10px] h-78 w-73"}
              >
                <Image
                  src={photo.original}
                  alt={camper.description}
                  className={"object-cover"}
                  fill
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className={"font-normal text-base text-[var(--text)]"}>
        {camper.description}
      </p>
    </div>
  );
}
