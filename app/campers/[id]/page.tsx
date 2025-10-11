import { getCamperById } from '@/lib/api/api';
import CamperIdclient from './CamperId.client';
import { baseMetadata } from '@/lib/metadata';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const { name } = await getCamperById(id);

  return {
    ...baseMetadata,
    title: `${name} - TravelTrucks`,
    openGraph: {
      ...baseMetadata.openGraph,
      title: `${name} - TravelTrucks`,
    },
    twitter: {
      ...baseMetadata.twitter,
      title: `${name} - TravelTrucks`,
    },
  };
}

export default async function page() {
  return <CamperIdclient />;
}
