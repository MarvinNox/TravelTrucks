"use client";

import CampersList from "@/components/CampersList/CampersList";
import { useCamperStore } from "@/lib/store/camperStore";
import { useEffect } from "react";

export default function Camperclient() {
  const { fetchCampers } = useCamperStore();

  useEffect(() => {
    fetchCampers();
  }, [fetchCampers]);

  return <CampersList />;
}
