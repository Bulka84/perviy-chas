import { useState } from 'react';
import AgentCard from '../agent/AgentCard';
import Button from '../ui/Button';

const PAGE_SIZE = 9;

export default function AgentGrid({ agents }) {
  const [page, setPage] = useState(1);
  const visible = agents.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < agents.length;

  if (agents.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 rounded-full bg-[#F0EBE3] flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🔍</span>
        </div>
        <h3 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-2">Агенты не найдены</h3>
        <p className="font-body text-[#6B6560]">Попробуйте изменить параметры поиска</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {visible.map(agent => (
          <AgentCard key={agent.id} agent={agent} animate={true} />
        ))}
      </div>

      {hasMore && (
        <div className="text-center mt-10">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setPage(p => p + 1)}
          >
            Загрузить ещё ({agents.length - visible.length})
          </Button>
        </div>
      )}
    </div>
  );
}
