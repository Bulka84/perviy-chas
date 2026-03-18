import { useState } from 'react';
import { Phone, MessageSquare, Shield, Award, Clock, MapPin, Check } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import StarRating from '../ui/StarRating';
import ReviewCard from './ReviewCard';

export default function AgentProfile({ agent }) {
  const [form, setForm] = useState({ name: '', phone: '', time: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT — main info */}
        <div className="lg:col-span-2 space-y-8">

          {/* Profile header */}
          <div className="bg-white rounded-3xl border border-[#E2DAD0] p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
              <Avatar name={agent.name} size="2xl" online={agent.online} />
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <h1 className="font-display text-3xl font-semibold text-[#1C1C1A]">{agent.name}</h1>
                  {agent.verified && (
                    <Badge variant="green">
                      <Shield size={11} /> Верифицирован
                    </Badge>
                  )}
                </div>
                <p className="font-body text-[#6B6560] mb-2">{agent.company}</p>
                <div className="flex items-center gap-1.5 text-[#6B6560] mb-4">
                  <MapPin size={14} />
                  <span className="font-body text-sm">{agent.city}, {agent.district}</span>
                </div>
                <StarRating rating={agent.rating} count={agent.reviewCount} size="md" />
              </div>
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="green">
                <Award size={11} /> Опыт {agent.experience} лет
              </Badge>
              {agent.available24h && (
                <Badge variant="green">
                  <Clock size={11} /> Работает 24/7
                </Badge>
              )}
              <Badge variant="accent">
                Ответ {agent.responseTime}
              </Badge>
              {agent.tags.map(tag => (
                <Badge key={tag} variant="default">{tag}</Badge>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button as="a" href={`tel:${agent.phone}`} size="lg" className="flex-1 justify-center gap-2">
                <Phone size={18} />
                {agent.phone}
              </Button>
              <Button variant="outline" size="lg" className="flex-1 justify-center gap-2">
                <MessageSquare size={18} />
                Написать
              </Button>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-3xl border border-[#E2DAD0] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-4">О себе</h2>
            <div className="space-y-3">
              {agent.description.split('\n\n').map((para, i) => (
                <p key={i} className="font-body text-[#6B6560] leading-relaxed">{para}</p>
              ))}
            </div>

            <h3 className="font-display text-xl font-semibold text-[#1C1C1A] mt-8 mb-4">Специализации</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {agent.specializations.map(spec => (
                <li key={spec} className="flex items-center gap-2 font-body text-sm text-[#1C1C1A]">
                  <Check size={15} className="text-[#3D6B4F] flex-shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* Packages */}
          <div className="bg-white rounded-3xl border border-[#E2DAD0] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-6">Услуги и цены</h2>
            <div className="space-y-4">
              {agent.packages.map((pkg, i) => (
                <div
                  key={pkg.name}
                  className={`rounded-2xl p-6 border transition-all ${
                    i === 1
                      ? 'border-[#3D6B4F] bg-[#3D6B4F]/5 ring-1 ring-[#3D6B4F]/20'
                      : 'border-[#E2DAD0] bg-[#F7F4EF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-body font-semibold text-[#1C1C1A]">Пакет «{pkg.name}»</h4>
                        {i === 1 && <Badge variant="green">Популярный</Badge>}
                      </div>
                      <p className="font-body text-sm text-[#6B6560]">{pkg.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-body text-xs text-[#6B6560]">от</div>
                      <div className="font-display text-2xl font-semibold text-[#1C1C1A]">
                        {pkg.price.toLocaleString('ru-RU')} ₽
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-3xl border border-[#E2DAD0] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-6">
              Отзывы ({agent.reviewCount})
            </h2>
            <div className="space-y-4">
              {agent.reviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — sticky sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 space-y-4">
            {/* Contact form */}
            <div className="bg-white rounded-3xl border border-[#E2DAD0] p-6 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-[#1C1C1A] mb-5">Оставить заявку</h3>
              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-[#3D6B4F]/10 flex items-center justify-center mx-auto mb-4">
                    <Check size={24} className="text-[#3D6B4F]" />
                  </div>
                  <p className="font-body font-medium text-[#1C1C1A] mb-2">Заявка отправлена</p>
                  <p className="font-body text-sm text-[#6B6560]">Агент свяжется с вами в указанное время</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="block font-body text-xs text-[#6B6560] mb-1.5 uppercase tracking-wider">Ваше имя</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Иван Иванов"
                      required
                      className="w-full px-4 py-3 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs text-[#6B6560] mb-1.5 uppercase tracking-wider">Телефон</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+7 (___) ___-__-__"
                      required
                      className="w-full px-4 py-3 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs text-[#6B6560] mb-1.5 uppercase tracking-wider">Удобное время</label>
                    <select
                      value={form.time}
                      onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                      className="w-full px-4 py-3 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20"
                    >
                      <option value="">Выберите время</option>
                      <option>Сейчас (срочно)</option>
                      <option>Утром (9:00–12:00)</option>
                      <option>Днём (12:00–17:00)</option>
                      <option>Вечером (17:00–21:00)</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full justify-center mt-2" size="md">
                    Оставить заявку
                  </Button>
                </form>
              )}
            </div>

            {/* Hotline */}
            <div className="bg-[#3D6B4F] text-white rounded-3xl p-6 text-center">
              <Clock size={24} className="mx-auto mb-2 opacity-80" />
              <p className="font-body text-sm opacity-80 mb-1">Горячая линия 24/7</p>
              <a href="tel:+79246300909" className="font-display text-2xl font-semibold hover:opacity-80 transition-opacity">
                +7 (924) 630-09-09
              </a>
              <p className="font-body text-xs mt-2 opacity-60">Звонок бесплатный</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
