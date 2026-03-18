import { FileText, UserCheck, PhoneCall, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const steps = [
  {
    num: 1,
    icon: FileText,
    title: 'Оформите пакет заранее',
    desc: 'Прижизненный договор за 15–25 тыс. руб. Как страховка — оформляете сейчас, активируете когда нужно.',
  },
  {
    num: 2,
    icon: UserCheck,
    title: 'Получите консьержа',
    desc: 'За вашей семьёй закрепляется персональный менеджер 24/7. Он знает всё о вашем договоре.',
  },
  {
    num: 3,
    icon: PhoneCall,
    title: 'Один звонок',
    desc: 'Когда случается смерть — вы звоните консьержу. Не в скорую, не в полицию. Консьерж координирует всё.',
  },
  {
    num: 4,
    icon: ShieldCheck,
    title: 'Всё решено',
    desc: 'Вывоз тела, документы, защита от навязывания. Семья в безопасности, вы — в курсе каждого шага.',
  },
];

function StepCard({ step, delay }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${delay} bg-white rounded-2xl border border-[#E2DAD0] p-6 hover:shadow-md transition-all duration-300`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-[#3D6B4F]/10 flex items-center justify-center">
          <step.icon size={22} className="text-[#3D6B4F]" />
        </div>
        <span className="font-display text-3xl font-semibold text-[#3D6B4F]/20">{step.num}</span>
      </div>
      <h3 className="font-body font-semibold text-[#1C1C1A] text-lg mb-2">{step.title}</h3>
      <p className="font-body text-sm text-[#6B6560] leading-relaxed">{step.desc}</p>
    </div>
  );
}

export default function SolutionSection() {
  const headRef = useScrollReveal();

  return (
    <section className="py-24 bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal text-center mb-12">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Решение</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-4">
            Как работает «Первый час»
          </h2>
          <p className="font-body text-[#6B6560] text-lg max-w-md mx-auto">
            Четыре шага от тревоги к полному спокойствию
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} delay={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
