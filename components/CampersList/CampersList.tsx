"use client";
import Image from "next/image";
import Link from "next/link";
import CategoriesList from "../CategoriesList/CategoriesList";
import Loader from "../Loader/Loader";
import { Button } from "@/components/ui/button";
import { truncateText } from "@/lib/utils";
import { Heart, Map, Star } from "lucide-react";
import { useCamperStore } from "@/lib/store/camperStore";

export default function CampersList() {
  const {
    filteredCampers,
    visibleCount,
    setVisibleCount,
    isLoading,
    favorites,
    toggleFavorite,
  } = useCamperStore();

  if (isLoading) return <Loader />;

  const data = filteredCampers();
  const visibleCampers = data.slice(0, visibleCount);
  const hasMore = visibleCount < data.length;

  if (data.length === 0) {
    return (
      <div className="text-center py-10 text-[var(--gray)]">
        <p>No campers found matching your filters.</p>
      </div>
    );
  }

  const loadMore = () => setVisibleCount(visibleCount + 5);

  return (
    <>
      <ul className={"flex flex-col gap-8 mb-10"}>
        {visibleCampers.map((camper, i) => {
          const isFavorite = favorites.includes(camper.id);

          return (
            <li
              key={`list_item_${i}`}
              className={
                "border border-[var(--gray-light)] rounded-[20px] p-6 grid grid-cols-[1fr_2fr] gap-6 max-w-[888px]"
              }
            >
              <div className="rounded-[10px] max-w-73 max-h-80 bg-gray-400 relative overflow-hidden">
                <Image
                  src={camper.gallery[0].thumb}
                  alt={camper.name}
                  className={"object-cover"}
                  fill
                />
              </div>
              <div className={"flex flex-col"}>
                <div className="flex justify-between items-center mb-2">
                  <h3 className={"font-semibold text-2xl text-[var(--main)]"}>
                    {truncateText(camper.name, 28)}
                  </h3>
                  <div className={"flex gap-3 items-center"}>
                    <p
                      className={
                        "font-semibold text-2xl text-[var(--main)] tracking-wide"
                      }
                    >{`€${camper.price}.00`}</p>
                    <Button
                      variant={"ghost"}
                      type="button"
                      onClick={() => toggleFavorite(camper.id)}
                      className="group cursor-pointer"
                    >
                      <Heart
                        width={24}
                        height={21}
                        className={`transition-colors ${
                          isFavorite
                            ? "fill-[var(--button)] stroke-[var(--button)]"
                            : "stroke-[var(--main)] group-hover:stroke-[var(--button)]"
                        }`}
                      />
                    </Button>
                  </div>
                </div>
                <div
                  className={
                    "flex items-center text-[var(--main)] font-normal text-[16px] gap-4 mb-6"
                  }
                >
                  <span className="flex items-center gap-1">
                    <Star
                      fill={"var(--rating)"}
                      stroke="none"
                      height={16}
                      width={16}
                    />
                    {`${camper.rating} (${camper.reviews.length} Reviews)`}
                  </span>
                  <span className="flex items-center gap-1">
                    <Map fill={"none"} stroke="var(--main)" size={20} />
                    {camper.location}
                  </span>
                </div>
                <p className="text-[var(--main)] font-normal text-[16px] line-clamp-1 mb-5">
                  {camper.description}
                </p>
                <CategoriesList
                  data={camper}
                  className={"[&>li:nth-child(n+8)]:hidden"}
                />
                <Button asChild variant={"default"} className={"max-w-[166px]"}>
                  <Link href={`/campers/${camper.id}`}>Show more</Link>
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      {hasMore && (
        <Button
          onClick={loadMore}
          variant={"outline"}
          className="w-36 !mb-10 !mx-auto"
        >
          Show more
        </Button>
      )}
    </>
  );
}
