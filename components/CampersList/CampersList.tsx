'use client';
import Image from 'next/image';
import Link from 'next/link';
import CategoriesList from '../CategoriesList/CategoriesList';
import Loader from '../Loader/Loader';
import { Button } from '@/components/ui/button';
import { truncateText } from '@/lib/utils';
import { Heart, Map, Star } from 'lucide-react';
import { useCamperStore } from '@/lib/store/camperStore';

export default function CampersList() {
  const { filteredCampers, visibleCount, setVisibleCount, isLoading, favorites, toggleFavorite } =
    useCamperStore();

  if (isLoading) return <Loader />;

  const data = filteredCampers();
  const visibleCampers = data.slice(0, visibleCount);
  const hasMore = visibleCount < data.length;

  if (data.length === 0) {
    return (
      <div className="py-10 text-center text-[var(--gray)]">
        <p>No campers found matching your filters.</p>
      </div>
    );
  }

  const loadMore = () => setVisibleCount(visibleCount + 5);

  return (
    <>
      <ul className={'mb-10 flex flex-col gap-8'}>
        {visibleCampers.map((camper, i) => {
          const isFavorite = favorites.includes(camper.id);

          return (
            <li
              key={`list_item_${i}`}
              className={
                'grid max-w-[888px] grid-cols-[1fr_2fr] gap-6 rounded-[20px] border border-[var(--gray-light)] p-6'
              }
            >
              <div className="relative max-h-80 max-w-73 overflow-hidden rounded-[10px] bg-gray-400">
                <Image
                  src={camper.gallery[0].thumb}
                  alt={camper.name}
                  className={'object-cover'}
                  fill
                  sizes="(max-width: 640px) 100vw, 292px"
                  priority
                />
              </div>
              <div className={'flex flex-col'}>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className={'text-2xl font-semibold text-[var(--main)]'}>
                    {truncateText(camper.name, 28)}
                  </h3>
                  <div className={'flex items-center gap-3'}>
                    <p
                      className={'text-2xl font-semibold tracking-wide text-[var(--main)]'}
                    >{`€${camper.price}.00`}</p>
                    <Button
                      variant={'ghost'}
                      type="button"
                      onClick={() => toggleFavorite(camper.id)}
                      className="group cursor-pointer"
                    >
                      <Heart
                        width={24}
                        height={21}
                        className={`transition-colors ${
                          isFavorite
                            ? 'fill-[var(--button)] stroke-[var(--button)]'
                            : 'stroke-[var(--main)] group-hover:stroke-[var(--button)]'
                        }`}
                      />
                    </Button>
                  </div>
                </div>
                <div
                  className={
                    'mb-6 flex items-center gap-4 text-[16px] font-normal text-[var(--main)]'
                  }
                >
                  <span className="flex items-center gap-1">
                    <Star fill={'var(--rating)'} stroke="none" height={16} width={16} />
                    {`${camper.rating} (${camper.reviews.length} Reviews)`}
                  </span>
                  <span className="flex items-center gap-1">
                    <Map fill={'none'} stroke="var(--main)" size={20} />
                    {camper.location}
                  </span>
                </div>
                <p className="mb-5 line-clamp-1 text-[16px] font-normal text-[var(--main)]">
                  {camper.description}
                </p>
                <CategoriesList data={camper} className={'[&>li:nth-child(n+8)]:hidden'} />
                <Button asChild variant={'default'} className={'max-w-[166px]'}>
                  <Link href={`/campers/${camper.id}`}>Show more</Link>
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      {hasMore && (
        <Button onClick={loadMore} variant={'outline'} className="!mx-auto !mb-10 w-36">
          Show more
        </Button>
      )}
    </>
  );
}
