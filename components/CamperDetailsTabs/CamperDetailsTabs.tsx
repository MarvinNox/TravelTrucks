'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CategoriesList from '@/components/CategoriesList/CategoriesList';
import VehicleDetails from '@/components/VehicleDetails/VehicleDetails';
import CamperDetailsForm from '../CamperDetailsForm/CamperDetailsForm';
import CamperReviews from '../CamperReviews/CamperReviews';
import { Camper } from '@/types/camper';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface CamperDetailsTabs {
  data: Camper;
}

export default function CamperDetailsTabs({ data: camper }: CamperDetailsTabs) {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState('features');

  useEffect(() => {
    if (window.location.hash === '#reviews') {
      setTab('reviews');
    } else {
      setTab('features');
    }
  }, [searchParams]);

  return (
    <Tabs value={tab} onValueChange={setTab} className="mb-15 gap-0">
      <div className="mb-11 w-auto border-b">
        <TabsList className="text-x m-0 mb-6 gap-10 bg-transparent p-0">
          <TabsTrigger
            value="features"
            className="transition-transform hover:scale-103 active:scale-101"
          >
            Features
          </TabsTrigger>
          <TabsTrigger
            value="reviews"
            className="transition-transform hover:scale-103 active:scale-101"
          >
            Reviews
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="features">
        <div className="grid grid-cols-2 gap-10">
          <div className="flex min-h-147 flex-col justify-between rounded-[10px] bg-[var(--inputs)] px-20 py-11">
            <CategoriesList data={camper} />
            <VehicleDetails data={camper} />
          </div>
          <div className="min-h-147 rounded-[10px] border border-[var(--gray-light)] px-20 py-11">
            <CamperDetailsForm />
          </div>
        </div>
      </TabsContent>
      <TabsContent id="reviews" value="reviews">
        <div className="grid grid-cols-2 gap-10">
          <div className="flex min-h-147 flex-col justify-between rounded-[10px] px-20 py-11">
            <CamperReviews data={camper.reviews} />
          </div>
          <div className="min-h-147 rounded-[10px] border border-[var(--gray-light)] px-20 py-11">
            <CamperDetailsForm />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
