import { Review } from '@/types/camper';
import { Avatar } from '@radix-ui/react-avatar';
import { AvatarFallback } from '../ui/avatar';
import ReviewRating from '../ReviewRating/ReviewRating';

interface CamperReviewsProps {
  data: Review[];
}

export default function CamperReviews({ data: reviews }: CamperReviewsProps) {
  return (
    <ul className="flex flex-col gap-11">
      {reviews.map((review, i) => {
        return (
          <li key={`${review.reviewer_name}_${i}`} className="text-base">
            <div className="mb-4 flex items-center gap-4">
              <Avatar>
                <AvatarFallback className="h-15 w-15 rounded-[60px] bg-[var(--badges)] text-2xl font-semibold text-[var(--button)]">
                  {review.reviewer_name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium text-[var(--main)]">{review.reviewer_name}</h3>
                <ReviewRating rating={review.reviewer_rating} />
              </div>
            </div>
            <p className="font-normal text-[var(--text)]">{review.comment}</p>
          </li>
        );
      })}
    </ul>
  );
}
