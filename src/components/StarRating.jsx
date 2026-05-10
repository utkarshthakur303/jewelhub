import { Star } from 'lucide-react';

export default function StarRating({ rating, reviewCount, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div
      className="flex items-center gap-2"
      aria-label={`Rating: ${rating} out of 5 stars, ${reviewCount} reviews`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            size={size}
            className="fill-champagne text-champagne"
            aria-hidden="true"
          />
        ))}
        {hasHalf && (
          <div className="relative" aria-hidden="true">
            <Star size={size} className="text-gray-200 fill-gray-200" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star size={size} className="fill-champagne text-champagne" />
            </div>
          </div>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={size}
            className="text-gray-200 fill-gray-200"
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="font-body text-xs text-pewter">
        {rating.toFixed(1)}
        {reviewCount != null && (
          <span className="ml-1 text-silver">({reviewCount})</span>
        )}
      </span>
    </div>
  );
}
