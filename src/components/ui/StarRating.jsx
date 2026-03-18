import { Star } from 'lucide-react';

export default function StarRating({ rating, count, size = 'sm', showCount = true }) {
  const starSize = size === 'sm' ? 14 : size === 'md' ? 16 : 20;
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={starSize}
            className={
              i < full
                ? 'fill-[#A67C52] text-[#A67C52]'
                : i === full && hasHalf
                ? 'fill-[#A67C52]/40 text-[#A67C52]'
                : 'fill-[#E2DAD0] text-[#E2DAD0]'
            }
          />
        ))}
      </div>
      {showCount && (
        <span className="text-[#6B6560] font-body text-sm">
          {rating.toFixed(1)}
          {count !== undefined && (
            <span className="ml-1">({count})</span>
          )}
        </span>
      )}
    </div>
  );
}
