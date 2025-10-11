'use client';

import CamperDetails from '@/components/CamperDetails/CamperDetails';
import CamperDetailsTabs from '@/components/CamperDetailsTabs/CamperDetailsTabs';
import { Spinner } from '@/components/ui/spinner';
import { getCamperById } from '@/lib/api/api';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export default function CamperIdclient() {
  const { id } = useParams<{ id: string }>();

  const {
    data: camper,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['camper', id],
    queryFn: () => getCamperById(id),
    refetchOnMount: true,
  });

  if (isLoading)
    return (
      <section className="container mx-auto grid flex-1 grid-rows-1 px-16">
        <Spinner className="container mx-auto size-14 flex-1 stroke-[var(--button)]" />
      </section>
    );
  if (error || !camper) return <p>Something went wrong.</p>;

  return (
    <section className="container mx-auto mt-12 grid grid-rows-1 px-16">
      <CamperDetails data={camper} />
      <CamperDetailsTabs data={camper} />
    </section>
  );
}
