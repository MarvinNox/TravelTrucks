'use client';

import { Camper } from '@/types/camper';
import { Map, MoveLeft, Star } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { useCamperStore } from '@/lib/store/camperStore';
import Link from 'next/link';

interface CamperDetailsProps {
  data: Camper;
}

export default function CamperDetails({ data: camper }: CamperDetailsProps) {
  const router = useRouter();
  const { setFilters } = useCamperStore();

  const handleBack = () => {
    setFilters({});
    router.replace('/campers');
  };

  return (
    <div className="items-left mb-15 flex flex-col">
      <Button onClick={handleBack} variant={'outline'} className="w-48">
        <MoveLeft />
        Go back
      </Button>
      <h3 className={'my-3 text-2xl font-semibold text-[var(--main)]'}>{camper.name}</h3>
      <div
        className={'unde mb-4 flex items-center gap-4 text-[16px] font-normal text-[var(--main)]'}
      >
        <Link href={`#reviews`} className="flex items-center gap-1 underline underline-offset-4">
          <Star fill={'var(--rating)'} stroke="none" height={16} width={16} />
          {`${camper.rating} (${camper.reviews.length} Reviews)`}
        </Link>
        <span className="flex items-center gap-1">
          <Map fill={'none'} stroke="var(--main)" size={20} />
          {`${camper.location}`}
        </span>
      </div>
      <div className={'mb-7 flex items-center gap-3'}>
        <p
          className={'text-2xl font-semibold tracking-wide text-[var(--main)]'}
        >{`€${camper.price}.00`}</p>
      </div>
      <ul className="mb-7 flex gap-12">
        {camper.gallery.map((photo, i) => {
          return (
            <li key={`${camper.name}_photo_${i}`}>
              <div className={'relative h-78 w-73 overflow-hidden rounded-[10px]'}>
                <Image
                  src={photo.original}
                  alt={camper.description}
                  className={'object-cover'}
                  fill
                  sizes="(max-width: 640px) 100vw, 292px"
                  priority
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className={'text-base font-normal text-[var(--text)]'}>{camper.description}</p>
    </div>
  );
}
