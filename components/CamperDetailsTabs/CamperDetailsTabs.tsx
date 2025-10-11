"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CategoriesList from "@/components/CategoriesList/CategoriesList";
import VehicleDetails from "@/components/VehicleDetails/VehicleDetails";
import CamperDetailsForm from "../CamperDetailsForm/CamperDetailsForm";
import CamperReviews from "../CamperReviews/CamperReviews";
import { Camper } from "@/types/camper";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

interface CamperDetailsTabs {
  data: Camper;
}

export default function CamperDetailsTabs({ data: camper }: CamperDetailsTabs) {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState("features");

  useEffect(() => {
    if (window.location.hash === "#reviews") {
      setTab("reviews");
    } else {
      setTab("features");
    }
  }, [searchParams]);

  return (
    <Tabs value={tab} onValueChange={setTab} className="mb-15 gap-0">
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
            <CamperDetailsForm />
          </div>
        </div>
      </TabsContent>
      <TabsContent id="reviews" value="reviews">
        <div className="grid grid-cols-2 gap-10">
          <div className="rounded-[10px] min-h-147 py-11 px-20 flex flex-col justify-between">
            <CamperReviews data={camper.reviews} />
          </div>
          <div className="border border-[var(--gray-light)] rounded-[10px] min-h-147 py-11 px-20">
            <CamperDetailsForm />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
