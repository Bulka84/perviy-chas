import { AlertTriangle, Phone, Users, DollarSign } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const chain = [
  { num: 1, icon: Phone, title: 'Смерть произошла', desc: 'Семья звонит в скорую и полицию', danger: false },
  { num: 2, icon: AlertTriangle, title: 'Утечка информации', desc: 'Данные о смерти мгновенно попадают к «чёрным агентам»', danger: true },
  { num: 3, icon: Users, title: 'Давление на семью', desc: 'Агенты приезжают раньше вас, давят на убитую горем семью', danger: true },
  { num: 4, icon: DollarSign, title: 'Переплата в 2–3 раза', desc: 'Семья соглашается на завышенные цены под давлением и стрессом', danger: false },
];

function ChainStep({ step, delay }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${delay} flex items-start gap-4 p-5 rounded-2xl border ${
        step.danger
          ? 'bg-red-50 border-red-200'
          : 'bg-[#F0EBE3] border-[#E2DAD0]'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        step.danger ? 'bg-red-100' : 'bg-[#3D6B4F]/10'
      }`}>
        <step.icon size={18} className={step.danger ? 'text-red-600' : 'text-[#3D6B4F]'} />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className={`font-body text-xs font-semibold uppercase tracking-wider ${
            step.danger ? 'text-red-500' : 'text-[#A67C52]'
          }`}>
            Шаг {step.num}
            {step.danger && ' — опасность'}
          </span>
        </div>
        <h4 className="font-body font-semibold text-[#1C1C1A] mb-0.5">{step.title}</h4>
        <p className="font-body text-sm text-[#6B6560]">{step.desc}</p>
      </div>
    </div>
  );
}

export default function ProblemSection() {
  const headRef = useScrollReveal();

  return (
    <section id="problem" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — text */}
          <div ref={headRef} className="reveal">
            <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Проблема</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-6">
              Кто позвонит первым —<br />тот и заработает
            </h2>
            <p className="font-body text-lg text-[#6B6560] leading-relaxed mb-4">
              В России информация о смерти — товар. Данные из скорой и полиции продаются «чёрным» ритуальным агентам за минуты.
            </p>
            <p className="font-body text-lg text-[#6B6560] leading-relaxed">
              Они приезжают к семье раньше, чем родственники успевают опомниться. Результат — переплата, навязанные услуги и полное бессилие в самый тяжёлый момент жизни.
            </p>
          </div>

          {/* Right — corruption chain */}
          <div className="flex flex-col gap-4">
            {chain.map((step, i) => (
              <ChainStep key={step.num} step={step} delay={i + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
