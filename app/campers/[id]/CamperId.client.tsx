"use client";

import { getCamperById } from "@/lib/api/api";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import CamperDetails from "@/components/CamperDetails/CamperDetails";
import CamperDetailsTabs from "@/components/CamperDetailsTabs/CamperDetailsTabs";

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
    <section className="container grid grid-rows-1 mt-12 px-16 mx-auto">
      <CamperDetails data={camper} />
      <CamperDetailsTabs data={camper} />
    </section>
  );
}
