import { Shield, Clock, Tag } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import StarRating from '../ui/StarRating';
import { featuredReviews } from '../../data/reviews';

const badges = [
  { icon: Shield, label: 'Проверенные агенты', desc: 'Каждый агент проходит верификацию документов и лицензий' },
  { icon: Clock, label: 'Работаем 24/7', desc: 'Помощь доступна в любое время суток, без выходных' },
  { icon: Tag, label: 'Без скрытых доплат', desc: 'Честные цены, прозрачные условия с первого звонка' },
];

const stats = [
  { value: '1 200+', label: 'агентов на платформе' },
  { value: '47', label: 'городов России' },
  { value: '4.9', label: 'средний рейтинг' },
  { value: '98%', label: 'клиентов довольны' },
];

function ReviewCard({ review, delay }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal reveal-delay-${delay} bg-white rounded-2xl p-6 border border-[#E2DAD0] shadow-sm hover:shadow-md transition-all duration-300`}>
      <StarRating rating={review.rating} showCount={false} size="sm" />
      <p className="font-body text-[#1C1C1A] leading-relaxed mt-4 mb-5 text-sm">«{review.text}»</p>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <div className="font-body font-semibold text-[#1C1C1A] text-sm">{review.author}</div>
          <div className="font-body text-xs text-[#6B6560]">{review.city}</div>
        </div>
        <div className="text-xs text-[#6B6560] font-body">Агент: {review.agent}</div>
      </div>
    </div>
  );
}

function BadgeCard({ icon: Icon, label, desc, delay }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal reveal-delay-${delay} flex items-start gap-4 bg-white rounded-2xl p-6 border border-[#E2DAD0]`}>
      <div className="w-12 h-12 rounded-xl bg-[#3D6B4F]/10 flex items-center justify-center flex-shrink-0">
        <Icon size={22} className="text-[#3D6B4F]" />
      </div>
      <div>
        <h4 className="font-body font-semibold text-[#1C1C1A] mb-1">{label}</h4>
        <p className="font-body text-sm text-[#6B6560]">{desc}</p>
      </div>
    </div>
  );
}

function StatsBlock() {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
      {stats.map(({ value, label }) => (
        <div key={label} className="text-center">
          <div className="font-display text-4xl sm:text-5xl font-semibold text-[#3D6B4F] mb-2">{value}</div>
          <div className="font-body text-[#6B6560] text-sm">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function TrustBlock() {
  const headRef = useScrollReveal();

  return (
    <section className="py-24 bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StatsBlock />

        {/* Trust badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {badges.map(({ icon, label, desc }, i) => (
            <BadgeCard key={label} icon={icon} label={label} desc={desc} delay={i + 1} />
          ))}
        </div>

        {/* Reviews heading */}
        <div ref={headRef} className="reveal text-center mb-12">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Отзывы</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A]">
            Нам доверяют
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredReviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} delay={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
