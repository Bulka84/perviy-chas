import { MapPin, Users, Phone } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const steps = [
  {
    num: '01',
    icon: MapPin,
    title: 'Укажите город',
    desc: 'Введите ваш город или район — система покажет всех доступных агентов рядом с вами.',
  },
  {
    num: '02',
    icon: Users,
    title: 'Выберите агента',
    desc: 'Изучите профили, рейтинги и отзывы. Выберите специалиста, которому доверяете.',
  },
  {
    num: '03',
    icon: Phone,
    title: 'Свяжитесь напрямую',
    desc: 'Звоните агенту напрямую — без посредников. Он приедет и возьмёт всё на себя.',
  },
];

function StepCard({ step, delay }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal reveal-delay-${delay} flex flex-col items-start`}>
      {/* Number + connector */}
      <div className="flex items-center gap-4 mb-6 w-full">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#3D6B4F]/10 border border-[#3D6B4F]/20 flex-shrink-0">
          <span className="font-display text-2xl font-bold text-[#3D6B4F]">{step.num}</span>
        </div>
        <div className="hidden md:flex flex-1 h-px bg-gradient-to-r from-[#3D6B4F]/30 to-transparent" />
      </div>

      <div className="w-12 h-12 rounded-xl bg-[#F0EBE3] flex items-center justify-center mb-4">
        <step.icon size={22} className="text-[#3D6B4F]" />
      </div>
      <h3 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-3">{step.title}</h3>
      <p className="font-body text-[#6B6560] leading-relaxed">{step.desc}</p>
    </div>
  );
}

export default function HowItWorksSection() {
  const headRef = useScrollReveal();
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal text-center max-w-xl mx-auto mb-16">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Просто и понятно</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-4">
            Как это работает
          </h2>
          <p className="font-body text-[#6B6560] text-lg">
            Три простых шага — и вы уже в руках профессионала
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} delay={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
