import { Star } from 'lucide-react';

interface ReviewRatingProps {
  rating: number;
}

export default function ReviewRating({ rating }: ReviewRatingProps) {
  const roundedRating = Math.round(rating);
  const totalStars = 5;

  return (
    <div className={'flex flex-row'}>
      {[...Array(totalStars)].map((_, index) => {
        const isActive = index < roundedRating;
        return (
          <Star
            key={index}
            fill={isActive ? 'var(--rating)' : 'var(--badges)'}
            stroke="none"
            size={24}
            className={'mr-0.5'}
          />
        );
      })}
    </div>
  );
}
