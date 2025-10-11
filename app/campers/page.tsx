import Camperclient from './Camper.client';
import { baseMetadata } from '@/lib/metadata';

export const metadata = {
  ...baseMetadata,
  title: 'Catalog - TravelTrucks',
  openGraph: {
    ...baseMetadata.openGraph,
    title: 'Catalog - TravelTrucks',
  },
  twitter: {
    ...baseMetadata.twitter,
    title: 'Catalog - TravelTrucks',
  },
};

export default function page() {
  return <Camperclient />;
}
