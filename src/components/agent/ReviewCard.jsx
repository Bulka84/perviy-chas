import StarRating from '../ui/StarRating';
import Avatar from '../ui/Avatar';

export default function ReviewCard({ review }) {
  const date = new Date(review.date).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className="bg-[#F7F4EF] rounded-2xl p-6 border border-[#E2DAD0]">
      <div className="flex items-center justify-between mb-3">
        <StarRating rating={review.rating} showCount={false} size="sm" />
        <span className="font-body text-xs text-[#6B6560]">{date}</span>
      </div>
      <p className="font-body text-[#1C1C1A] leading-relaxed text-sm mb-4">«{review.text}»</p>
      <div className="flex items-center gap-3">
        <Avatar name={review.author} size="sm" />
        <div>
          <div className="font-body font-semibold text-[#1C1C1A] text-sm">{review.author}</div>
          {review.city && <div className="font-body text-xs text-[#6B6560]">{review.city}</div>}
        </div>
      </div>
    </div>
  );
}
