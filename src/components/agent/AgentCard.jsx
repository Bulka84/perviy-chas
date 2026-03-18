import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ChevronRight } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import StarRating from '../ui/StarRating';
import Button from '../ui/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AgentCard({ agent, animate = true }) {
  const ref = useScrollReveal();

  const card = (
    <div className="group bg-white rounded-2xl border border-[#E2DAD0] p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Header row */}
      <div className="flex items-start gap-4 mb-4">
        <Avatar name={agent.name} size="md" online={agent.online} />
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg font-semibold text-[#1C1C1A] leading-tight mb-0.5 group-hover:text-[#3D6B4F] transition-colors">
            {agent.name}
          </h3>
          <p className="font-body text-xs text-[#6B6560] mb-1 truncate">{agent.company}</p>
          <div className="flex items-center gap-1 text-[#6B6560]">
            <MapPin size={12} />
            <span className="font-body text-xs">{agent.city}, {agent.district}</span>
          </div>
        </div>
        {agent.verified && (
          <div title="Верифицированный агент">
            <Badge variant="green">✓</Badge>
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="mb-4">
        <StarRating rating={agent.rating} count={agent.reviewCount} size="sm" />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {agent.tags.map(tag => (
          <Badge key={tag} variant={tag === '24/7' ? 'green' : 'default'}>
            {tag === '24/7' && <Clock size={10} />}
            {tag}
          </Badge>
        ))}
      </div>

      {/* Info row */}
      <div className="flex items-center justify-between mb-5 py-3 border-t border-[#E2DAD0]">
        <div>
          <div className="font-body text-xs text-[#6B6560]">Стоимость от</div>
          <div className="font-display text-lg font-semibold text-[#1C1C1A]">
            {agent.priceFrom.toLocaleString('ru-RU')} ₽
          </div>
        </div>
        <div className="text-right">
          <div className="font-body text-xs text-[#6B6560]">Опыт</div>
          <div className="font-body text-sm font-medium text-[#1C1C1A]">{agent.experience} лет</div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-auto">
        <Button
          as={Link}
          to={`/agent/${agent.id}`}
          variant="outline"
          size="sm"
          className="flex-1 justify-center"
        >
          Подробнее
        </Button>
        <Button
          as="a"
          href={`tel:${agent.phone}`}
          variant="primary"
          size="sm"
          className="flex-1 justify-center gap-1"
        >
          <Phone size={14} />
          Позвонить
        </Button>
      </div>
    </div>
  );

  if (!animate) return card;

  return (
    <div ref={ref} className="reveal h-full">
      {card}
    </div>
  );
}
