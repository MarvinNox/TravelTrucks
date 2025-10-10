"use client";

import { getCamperById } from "@/lib/api/api";
import { useQuery } from "@tanstack/react-query";
import { Map, Star } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CategoriesList from "@/components/CategoriesList/CategoriesList";
import VehicleDetails from "@/components/VehicleDetails/VehicleDetails";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function CamperIdclient() {
  const { id } = useParams<{ id: string }>();

  const {
    data: camper,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["camper", id],
    queryFn: () => getCamperById(id),
    refetchOnMount: true,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error || !camper) return <p>Something went wrong.</p>;

  return (
    <section className="container grid grid-rows-2 mt-12 px-16">
      <div className="flex flex-col items-left">
        <h3 className={"font-semibold text-2xl text-[var(--main)] mb-3"}>
          {camper.name}
        </h3>
        <div
          className={
            "flex items-center text-[var(--main)] font-normal text-[16px] gap-4 mb-4 unde"
          }
        >
          <span className="flex items-center gap-1">
            <Star fill={"var(--rating)"} stroke="none" height={16} width={16} />
            {`${camper.rating} (${camper.reviews.length} Reviews)`}
          </span>
          <span className="flex items-center gap-1">
            <Map fill={"none"} stroke="var(--main)" size={20} />
            {`${camper.location}`}
          </span>
        </div>
        <div className={"flex gap-3 items-center mb-7"}>
          <p
            className={
              "font-semibold text-2xl text-[var(--main)] tracking-wide"
            }
          >{`€${camper.price}.00`}</p>
        </div>
        <ul className="flex gap-12 mb-7">
          {camper.gallery.map((photo, i) => {
            return (
              <li key={`${camper.name}_photo_${i}`}>
                <div
                  className={
                    "relative overflow-hidden rounded-[10px] h-78 w-73"
                  }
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
      {/* Need to separate it to components */}

      <Tabs defaultValue="features" className="mb-15 gap-0">
        <div className="w-auto border-b mb-11">
          <TabsList className="bg-transparent text-x gap-10 p-0 m-0 mb-6">
            <TabsTrigger value="features" className="">
              Features
            </TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="features">
          <div className="grid grid-cols-2 gap-10">
            <div className="bg-[var(--inputs)] rounded-[10px] min-h-147 py-11 px-20 flex flex-col justify-between">
              <CategoriesList data={camper} />
              <VehicleDetails data={camper} />
            </div>
            <div className="border border-[var(--gray-light)] rounded-[10px] min-h-147 py-11 px-20">
              <form className="w-full">
                <FieldSet>
                  <FieldLegend>Book your campervan now</FieldLegend>
                  <FieldDescription>
                    Stay connected! We are always ready to help you.
                  </FieldDescription>
                  <FieldGroup>
                    <Field>
                      <Input
                        id="name"
                        required
                        placeholder="Name*"
                        className="bg-[var(--inputs)] border-none min-h-[60px] rounded-[12px]"
                      />
                    </Field>
                    <Field>
                      <Input
                        id="email"
                        required
                        type="email"
                        placeholder="Email*"
                        className="bg-[var(--inputs)] border-none min-h-[60px] rounded-[12px]"
                      />
                    </Field>
                    <Field>
                      <Input
                        id="booking"
                        required
                        placeholder="Booking date*"
                        className="bg-[var(--inputs)] border-none min-h-[60px] rounded-[12px]"
                      />
                    </Field>
                    <Field>
                      <Input
                        id="comment"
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
            </div>
          </div>
        </TabsContent>
        <TabsContent value="reviews"></TabsContent>
      </Tabs>
    </section>
  );
}
