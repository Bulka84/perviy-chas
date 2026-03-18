import { X, Check } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const withoutItems = [
  'Информация о смерти утекает к «чёрным» агентам',
  'Незнакомцы давят на семью в первые часы',
  'Навязанные услуги и переплата в 2–3 раза',
  'Семья одна против системы в момент горя',
];

const withItems = [
  'Консьерж — единственное контактное лицо для всех служб',
  'Информация не попадает к посторонним',
  'Фиксированная цена, прозрачные условия',
  'Семья защищена, вы — в курсе каждого шага',
];

export default function ShieldSection() {
  const headRef = useScrollReveal();
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section className="py-24 bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal text-center mb-12">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Консьерж-щит</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-4">
            Как это меняет ситуацию
          </h2>
          <p className="font-body text-[#6B6560] text-lg max-w-lg mx-auto">
            Консьерж становится вашим щитом между семьёй и внешним миром
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Without */}
          <div ref={leftRef} className="reveal reveal-delay-1 bg-white rounded-2xl p-8 border-2 border-red-200">
            <h3 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-6">Без защиты</h3>
            <ul className="space-y-4">
              {withoutItems.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X size={14} className="text-red-500" />
                  </div>
                  <span className="font-body text-[#6B6560]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* With */}
          <div ref={rightRef} className="reveal reveal-delay-2 bg-[#3D6B4F]/5 rounded-2xl p-8 border-2 border-[#3D6B4F]">
            <h3 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-6">С консьерж-щитом</h3>
            <ul className="space-y-4">
              {withItems.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#3D6B4F]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={14} className="text-[#3D6B4F]" />
                  </div>
                  <span className="font-body text-[#1C1C1A]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
