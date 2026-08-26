import { Star } from "lucide-react";

interface Props {
  rating: number;
  reviewsCount?: number;
}

const ProductRate = ({ rating, reviewsCount }: Props) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => {
        const starValue = index + 1;

        if (starValue <= rating) {
          return (
            <Star key={index} size={16} className="fill-accent text-accent" />
          );
        }

        return <Star key={index} size={16} className="fill-muted/30 text-muted/30" />;
      })}
      {reviewsCount ? (
        <span className="text-xs text-muted-foreground mx-1">
          ({reviewsCount})
        </span>
      ) : null}
    </div>
  );
};

export default ProductRate;
