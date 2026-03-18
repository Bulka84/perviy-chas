import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import FilterPanel from '../components/catalog/FilterPanel';
import AgentGrid from '../components/catalog/AgentGrid';
import { agents } from '../data/agents';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  useScrollRevealAll();

  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    minRating: searchParams.get('rating') || '',
    maxPrice: '',
    available24h: searchParams.get('available24h') === '1',
    minExp: '',
  });

  const filtered = useMemo(() => {
    return agents.filter(agent => {
      if (query) {
        const q = query.toLowerCase();
        const match =
          agent.name.toLowerCase().includes(q) ||
          agent.company.toLowerCase().includes(q) ||
          agent.city.toLowerCase().includes(q) ||
          agent.tags.some(t => t.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (filters.city && agent.city !== filters.city) return false;
      if (filters.minRating && agent.rating < parseFloat(filters.minRating)) return false;
      if (filters.maxPrice && agent.priceFrom > parseInt(filters.maxPrice)) return false;
      if (filters.available24h && !agent.available24h) return false;
      if (filters.minExp && agent.experience < parseInt(filters.minExp)) return false;
      return true;
    });
  }, [query, filters]);

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-3">
            Агенты в вашем городе
          </h1>
          <p className="font-body text-[#6B6560] text-lg">
            Найдено {filtered.length} специалистов
          </p>
        </div>

        {/* Search + mobile filter toggle */}
        <div className="flex items-center gap-3 mb-8">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B6560]" size={18} />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Имя агента, город, услуга..."
              className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-[#E2DAD0] font-body text-sm text-[#1C1C1A] placeholder-[#6B6560]/60 focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20 shadow-sm"
            />
          </div>
          {/* Mobile-only filter button */}
          <div className="lg:hidden">
            <FilterPanel filters={filters} onChange={setFilters} resultCount={filtered.length} mobileOnly />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar only */}
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <FilterPanel filters={filters} onChange={setFilters} resultCount={filtered.length} desktopOnly />
          </aside>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            <AgentGrid agents={filtered} />
          </div>
        </div>
      </div>
    </main>
  );
}
