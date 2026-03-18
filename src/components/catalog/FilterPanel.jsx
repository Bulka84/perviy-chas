import { useState } from 'react';
import { SlidersHorizontal, X, MapPin, Star, Wallet, Clock, Briefcase } from 'lucide-react';
import Button from '../ui/Button';
import { cities } from '../../data/agents';

export default function FilterPanel({ filters, onChange, resultCount, desktopOnly = false, mobileOnly = false }) {
  const [open, setOpen] = useState(false);

  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const clearAll = () => {
    onChange({ city: '', minRating: '', maxPrice: '', available24h: false, minExp: '' });
  };

  const hasFilters = filters.city || filters.minRating || filters.maxPrice || filters.available24h || filters.minExp;

  const panelContent = (
    <div className="space-y-5">
      {/* City */}
      <div>
        <label className="flex items-center gap-1.5 font-body text-xs text-[#6B6560] uppercase tracking-wider mb-2">
          <MapPin size={12} /> Город
        </label>
        <select
          value={filters.city}
          onChange={e => handleChange('city', e.target.value)}
          className="w-full px-3 py-2.5 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm text-[#1C1C1A] focus:outline-none focus:border-[#3D6B4F] appearance-none cursor-pointer"
        >
          <option value="">Все города</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Rating */}
      <div>
        <label className="flex items-center gap-1.5 font-body text-xs text-[#6B6560] uppercase tracking-wider mb-2">
          <Star size={12} /> Рейтинг
        </label>
        <div className="space-y-1.5">
          {[
            { value: '', label: 'Любой рейтинг' },
            { value: '5', label: '★★★★★ 5.0' },
            { value: '4.5', label: '★★★★½ от 4.5' },
            { value: '4', label: '★★★★ от 4.0' },
          ].map(opt => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="rating"
                value={opt.value}
                checked={filters.minRating === opt.value}
                onChange={e => handleChange('minRating', e.target.value)}
                className="accent-[#3D6B4F]"
              />
              <span className="font-body text-sm text-[#1C1C1A] group-hover:text-[#3D6B4F] transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="flex items-center gap-1.5 font-body text-xs text-[#6B6560] uppercase tracking-wider mb-2">
          <Wallet size={12} /> Цена пакета
        </label>
        <div className="space-y-1.5">
          {[
            { value: '', label: 'Любая цена' },
            { value: '40000', label: 'до 40 000 ₽' },
            { value: '70000', label: 'до 70 000 ₽' },
            { value: '100000', label: 'до 100 000 ₽' },
          ].map(opt => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="price"
                value={opt.value}
                checked={filters.maxPrice === opt.value}
                onChange={e => handleChange('maxPrice', e.target.value)}
                className="accent-[#3D6B4F]"
              />
              <span className="font-body text-sm text-[#1C1C1A] group-hover:text-[#3D6B4F] transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <label className="flex items-center gap-1.5 font-body text-xs text-[#6B6560] uppercase tracking-wider mb-2">
          <Clock size={12} /> Доступность
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.available24h}
            onChange={e => handleChange('available24h', e.target.checked)}
            className="w-4 h-4 rounded accent-[#3D6B4F]"
          />
          <span className="font-body text-sm text-[#1C1C1A] group-hover:text-[#3D6B4F] transition-colors">
            Работает 24/7
          </span>
        </label>
      </div>

      {/* Experience */}
      <div>
        <label className="flex items-center gap-1.5 font-body text-xs text-[#6B6560] uppercase tracking-wider mb-2">
          <Briefcase size={12} /> Опыт работы
        </label>
        <select
          value={filters.minExp}
          onChange={e => handleChange('minExp', e.target.value)}
          className="w-full px-3 py-2.5 bg-[#F7F4EF] rounded-xl border border-[#E2DAD0] font-body text-sm text-[#1C1C1A] focus:outline-none focus:border-[#3D6B4F] appearance-none cursor-pointer"
        >
          <option value="">Любой</option>
          <option value="3">от 3 лет</option>
          <option value="5">от 5 лет</option>
          <option value="10">от 10 лет</option>
        </select>
      </div>

      {hasFilters && (
        <button
          onClick={clearAll}
          className="flex items-center gap-1.5 font-body text-sm text-[#6B6560] hover:text-[#3D6B4F] transition-colors"
        >
          <X size={14} /> Сбросить фильтры
        </button>
      )}
    </div>
  );

  const desktopPanel = (
    <div className="bg-white rounded-2xl border border-[#E2DAD0] p-6 sticky top-28">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-body font-semibold text-[#1C1C1A]">Фильтры</h3>
        <span className="font-body text-xs text-[#6B6560] bg-[#F0EBE3] px-2 py-1 rounded-full">
          {resultCount} агентов
        </span>
      </div>
      {panelContent}
    </div>
  );

  const mobilePanel = (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E2DAD0] rounded-xl font-body text-sm text-[#1C1C1A] hover:border-[#3D6B4F] transition-colors"
      >
        <SlidersHorizontal size={15} className="text-[#3D6B4F]" />
        Фильтры
        {hasFilters && <span className="w-2 h-2 rounded-full bg-[#3D6B4F] flex-shrink-0" />}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/30" onClick={() => setOpen(false)} />
          <div className="w-80 bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-body font-semibold text-[#1C1C1A]">Фильтры</h3>
              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-[#6B6560]" />
              </button>
            </div>
            {panelContent}
            <Button className="w-full justify-center mt-6" onClick={() => setOpen(false)}>
              Применить
            </Button>
          </div>
        </div>
      )}
    </>
  );

  if (desktopOnly) return desktopPanel;
  if (mobileOnly) return mobilePanel;

  return (
    <>
      <div className="hidden lg:block">{desktopPanel}</div>
      <div className="lg:hidden">{mobilePanel}</div>
    </>
  );
}
