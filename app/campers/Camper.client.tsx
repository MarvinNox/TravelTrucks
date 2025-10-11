"use client";

import CampersList from "@/components/CampersList/CampersList";
import { useCamperStore } from "@/lib/store/camperStore";
import { useEffect } from "react";

export default function Camperclient() {
  const { campers, filters, fetchCampers, filteredCampers } = useCamperStore();

  useEffect(() => {
    fetchCampers();
  }, [fetchCampers]);

  const filtered = filteredCampers();

  return <CampersList data={filtered} />;
}
