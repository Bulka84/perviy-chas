import { Link } from 'react-router-dom';
import LandingHero from '../components/landing/LandingHero';
import ProblemSection from '../components/landing/ProblemSection';
import SolutionSection from '../components/landing/SolutionSection';
import PackageSection from '../components/landing/PackageSection';
import ShieldSection from '../components/landing/ShieldSection';
import QuoteSection from '../components/landing/QuoteSection';
import CTASection from '../components/landing/CTASection';
import TrustBlock from '../components/sections/TrustBlock';
import AgentCard from '../components/agent/AgentCard';
import Button from '../components/ui/Button';
import { agents } from '../data/agents';
import { useScrollRevealAll } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  useScrollRevealAll();

  const featured = agents.filter(a => a.rating >= 4.9 && a.verified).slice(0, 3);

  return (
    <main>
      <LandingHero />
      <ProblemSection />
      <SolutionSection />
      <PackageSection />
      <ShieldSection />
      <QuoteSection />

      {/* Featured agents */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Лучшие специалисты</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-4">
              Рекомендуемые агенты
            </h2>
            <p className="font-body text-[#6B6560] text-lg max-w-md mx-auto">
              Проверенные специалисты с высоким рейтингом и большим опытом
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featured.map(agent => (
              <AgentCard key={agent.id} agent={agent} animate={true} />
            ))}
          </div>

          <div className="text-center">
            <Button
              as={Link}
              to="/catalog"
              variant="outline"
              size="lg"
              className="gap-2"
            >
              Смотреть всех агентов
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <TrustBlock />
      <CTASection />
    </main>
  );
}
