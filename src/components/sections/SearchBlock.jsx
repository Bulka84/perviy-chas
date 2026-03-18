import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, Star, DollarSign, Clock } from 'lucide-react';
import Button from '../ui/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { cities } from '../../data/agents';

export default function SearchBlock() {
  const [city, setCity] = useState('');
  const [minRating, setMinRating] = useState('');
  const [available24h, setAvailable24h] = useState(false);
  const navigate = useNavigate();
  const ref = useScrollReveal();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (minRating) params.set('rating', minRating);
    if (available24h) params.set('available24h', '1');
    navigate('/catalog?' + params.toString());
  };

  return (
    <section className="py-24 bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal bg-white rounded-3xl shadow-sm border border-[#E2DAD0] p-8 sm:p-12">
          <div className="text-center mb-10">
            <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Поиск</p>
            <h2 className="font-display text-4xl font-semibold text-[#1C1C1A]">
              Найдите агента в вашем городе
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* City */}
            <div className="relative">
              <label className="block font-body text-xs text-[#6B6560] mb-2 uppercase tracking-wider">Город</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6560]" size={16} />
                <select
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm text-[#1C1C1A] focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20 appearance-none cursor-pointer"
                >
                  <option value="">Все города</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block font-body text-xs text-[#6B6560] mb-2 uppercase tracking-wider">Рейтинг</label>
              <div className="relative">
                <Star className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6560]" size={16} />
                <select
                  value={minRating}
                  onChange={e => setMinRating(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm text-[#1C1C1A] focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20 appearance-none cursor-pointer"
                >
                  <option value="">Любой</option>
                  <option value="5">5 звёзд</option>
                  <option value="4.5">от 4.5</option>
                  <option value="4">от 4.0</option>
                </select>
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="block font-body text-xs text-[#6B6560] mb-2 uppercase tracking-wider">Стоимость</label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6560]" size={16} />
                <select
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm text-[#1C1C1A] focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20 appearance-none cursor-pointer"
                >
                  <option>Любая</option>
                  <option>до 40 000 ₽</option>
                  <option>40 000 – 80 000 ₽</option>
                  <option>от 80 000 ₽</option>
                </select>
              </div>
            </div>

            {/* Availability */}
            <div>
              <label className="block font-body text-xs text-[#6B6560] mb-2 uppercase tracking-wider">Доступность</label>
              <label className="flex items-center gap-3 h-[46px] bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] px-4 cursor-pointer hover:border-[#3D6B4F] transition-colors">
                <input
                  type="checkbox"
                  checked={available24h}
                  onChange={e => setAvailable24h(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#3D6B4F]"
                />
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-[#3D6B4F]" />
                  <span className="font-body text-sm text-[#1C1C1A]">Работает 24/7</span>
                </div>
              </label>
            </div>
          </div>

          <div className="flex justify-center">
            <Button size="lg" onClick={handleSearch} className="px-12 gap-2">
              <Search size={18} />
              Показать агентов
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
