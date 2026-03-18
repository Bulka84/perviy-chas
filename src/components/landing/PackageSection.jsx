import { Truck, FileCheck, ShieldAlert, Building2, Flame, Headphones } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const services = [
  { icon: Truck, title: 'Вывоз тела', desc: 'Организация транспортировки в морг, без задержек и посредников' },
  { icon: FileCheck, title: 'Оформление документов', desc: 'Медицинское свидетельство, гербовое, справка о смерти — всё берём на себя' },
  { icon: ShieldAlert, title: 'Защита от «чёрных» агентов', desc: 'Консьерж становится контактным лицом — утечки информации идут к нему, не к семье' },
  { icon: Building2, title: 'Координация с моргом', desc: 'Подготовка тела, бальзамирование, выбор ритуальных принадлежностей' },
  { icon: Flame, title: 'Организация церемонии', desc: 'Кремация или захоронение, зал прощания, транспорт, цветы' },
  { icon: Headphones, title: 'Консьерж 24/7', desc: 'Персональный менеджер на связи в любое время суток, без выходных' },
];

function ServiceCard({ service, delay }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${delay} bg-[#F7F4EF] rounded-2xl p-6 border border-[#E2DAD0] hover:shadow-md transition-all duration-300`}
    >
      <div className="w-12 h-12 rounded-xl bg-[#3D6B4F]/10 flex items-center justify-center mb-4">
        <service.icon size={22} className="text-[#3D6B4F]" />
      </div>
      <h3 className="font-body font-semibold text-[#1C1C1A] mb-2">{service.title}</h3>
      <p className="font-body text-sm text-[#6B6560] leading-relaxed">{service.desc}</p>
    </div>
  );
}

export default function PackageSection() {
  const headRef = useScrollReveal();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal text-center mb-4">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">Состав пакета</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A] mb-4">
            Что входит в защиту
          </h2>
        </div>

        {/* Price */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-[#3D6B4F]/10 rounded-full px-6 py-3">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#3D6B4F]">15 000 — 25 000 ₽</span>
          </div>
          <p className="font-body text-sm text-[#6B6560] mt-2">Единоразовый платёж за полный пакет защиты</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} delay={(i % 4) + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
