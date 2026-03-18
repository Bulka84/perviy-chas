import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AgentProfile from '../components/agent/AgentProfile';
import { agents } from '../data/agents';

export default function AgentPage() {
  const { id } = useParams();
  const agent = agents.find(a => a.id === parseInt(id));

  if (!agent) {
    return (
      <main className="pt-32 pb-20 min-h-screen bg-[#F7F4EF] flex items-center justify-center">
        <div className="text-center">
          <div className="font-display text-8xl font-bold text-[#3D6B4F]/20 mb-4">404</div>
          <h2 className="font-display text-3xl font-semibold text-[#1C1C1A] mb-2">Агент не найден</h2>
          <p className="font-body text-[#6B6560] mb-6">Возможно, профиль был удалён или ссылка устарела</p>
          <Link to="/catalog" className="font-body text-[#3D6B4F] hover:underline">
            ← Вернуться к каталогу
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 font-body text-sm text-[#6B6560] hover:text-[#3D6B4F] transition-colors"
        >
          <ArrowLeft size={15} />
          Назад к каталогу
        </Link>
      </div>
      <AgentProfile agent={agent} />
    </main>
  );
}
