import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone, FileText, Users, Car, Church, Heart,
  ChevronDown, ChevronUp, CheckCircle, ArrowRight
} from 'lucide-react';
import Button from '../components/ui/Button';
import { useScrollReveal, useScrollRevealAll } from '../hooks/useScrollReveal';

const steps = [
  {
    icon: Phone,
    num: '01',
    title: 'Позвоните или найдите агента онлайн',
    desc: 'Позвоните на горячую линию или выберите агента в каталоге. Мы работаем круглосуточно. Агент ответит в течение нескольких минут.',
    accent: 'Среднее время ответа — 12 минут',
  },
  {
    icon: Car,
    num: '02',
    title: 'Агент приедет к вам',
    desc: 'Специалист прибудет по вашему адресу и возьмёт на себя все организационные вопросы. Вы не останетесь одни ни на минуту.',
    accent: 'Приезд в течение 1 часа',
  },
  {
    icon: FileText,
    num: '03',
    title: 'Оформление документов',
    desc: 'Агент поможет оформить медицинское свидетельство о смерти, справку о смерти в ЗАГСе и все необходимые документы для захоронения.',
    accent: 'Полное документальное сопровождение',
  },
  {
    icon: Users,
    num: '04',
    title: 'Организация прощания',
    desc: 'Подбор зала, транспортировка, оформление — всё в соответствии с вашими пожеланиями и традициями. Мы учитываем каждую деталь.',
    accent: 'Православные, мусульманские, гражданские обряды',
  },
  {
    icon: Church,
    num: '05',
    title: 'Захоронение',
    desc: 'Агент координирует все вопросы с кладбищем или крематорием, обеспечивает транспорт и техническое сопровождение церемонии.',
    accent: 'Работаем со всеми кладбищами города',
  },
  {
    icon: Heart,
    num: '06',
    title: 'Поддержка после',
    desc: 'Помощь с установкой памятника, поминальным обедом и другими вопросами, которые возникают после похорон. Мы рядом столько, сколько нужно.',
    accent: 'Сопровождение до 40 дней',
  },
];

const faqs = [
  {
    q: 'Как быстро агент может приехать?',
    a: 'В большинстве случаев агент прибывает в течение одного часа. Агенты с пометкой «Выезд за час» гарантируют это время в пределах города. Для отдалённых районов время может составить 1,5–2 часа.',
  },
  {
    q: 'Какие документы нужны для организации похорон?',
    a: 'Потребуются: медицинское свидетельство о смерти (выдаётся в медицинском учреждении или вызовом врача), паспорт умершего, паспорт заявителя. Агент поможет оформить все остальные документы, включая справку в ЗАГСе и разрешение на захоронение.',
  },
  {
    q: 'Что включает базовый пакет услуг?',
    a: 'Базовый пакет включает: оформление документов, транспортировку умершего, гроб стандартной комплектации, организацию места на кладбище, венок. Стоимость начинается от 30 000 ₽ и зависит от города и конкретного агента.',
  },
  {
    q: 'Есть ли скрытые доплаты?',
    a: 'Нет. Агенты платформы «Первый Час» обязуются называть полную стоимость услуг при первом обращении. Если вы столкнулись с необоснованными доплатами — сообщите нам через горячую линию.',
  },
  {
    q: 'Можно ли организовать похороны по мусульманским или другим традициям?',
    a: 'Да. На платформе есть агенты, специализирующиеся на православных, мусульманских, католических и гражданских обрядах. При поиске используйте фильтр по специализации или уточните у агента при первом звонке.',
  },
  {
    q: 'Что делать, если смерть наступила ночью или в выходной день?',
    a: 'Звоните на горячую линию +7 (924) 630-09-09 — она работает круглосуточно без выходных. Агенты с пометкой «24/7» готовы приехать в любое время. Первый звонок бесплатный.',
  },
  {
    q: 'Как происходит оплата?',
    a: 'Оплата производится напрямую агенту — наличными или по безналичному расчёту. Полный счёт вы получаете до начала оказания услуг. Предоплата не требуется до выезда агента.',
  },
  {
    q: 'Можно ли перевезти умершего из другого города?',
    a: 'Да. Многие агенты на платформе организуют межгородские и межрегиональные перевозки. Выберите агента в нужном городе или позвоните на горячую линию — мы подберём специалиста.',
  },
  {
    q: 'Как проверяются агенты на платформе?',
    a: 'Каждый агент проходит верификацию документов: лицензии на ритуальные услуги, паспорт, свидетельство о регистрации. Отзывы на платформе — реальные, от семей, воспользовавшихся услугами. Значок «Верифицирован» подтверждает проверку.',
  },
  {
    q: 'Что делать, если я недоволен работой агента?',
    a: 'Свяжитесь с нашей службой поддержки по горячей линии или через форму обратной связи. Мы разберём каждую ситуацию. Агенты с систематическими жалобами отключаются от платформы.',
  },
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#E2DAD0] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-body font-medium text-[#1C1C1A]">{item.q}</span>
        {open
          ? <ChevronUp size={18} className="text-[#3D6B4F] flex-shrink-0" />
          : <ChevronDown size={18} className="text-[#6B6560] flex-shrink-0" />
        }
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-64 pb-5' : 'max-h-0'}`}>
        <p className="font-body text-[#6B6560] leading-relaxed">{item.a}</p>
      </div>
    </div>
  );
}

function StepItem({ step, i }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal reveal-delay-${(i % 4) + 1} flex gap-6`}>
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-[#3D6B4F]/10 border border-[#3D6B4F]/20 flex items-center justify-center flex-shrink-0">
          <step.icon size={22} className="text-[#3D6B4F]" />
        </div>
        {i < steps.length - 1 && <div className="w-px flex-1 my-3 bg-gradient-to-b from-[#3D6B4F]/30 to-transparent" />}
      </div>
      <div className="pb-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-body text-xs text-[#6B6560]">{step.num}</span>
        </div>
        <h3 className="font-display text-xl font-semibold text-[#1C1C1A] mb-2">{step.title}</h3>
        <p className="font-body text-[#6B6560] mb-3 leading-relaxed">{step.desc}</p>
        <div className="inline-flex items-center gap-1.5 text-xs font-body text-[#3D6B4F] bg-[#3D6B4F]/10 px-3 py-1.5 rounded-full">
          <CheckCircle size={12} />
          {step.accent}
        </div>
      </div>
    </div>
  );
}

export default function HowItWorksPage() {
  useScrollRevealAll();
  const faqRef = useScrollReveal();
  const agentRef = useScrollReveal();

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[#F7F4EF]">
      {/* Hero */}
      <section className="py-16 bg-white border-b border-[#E2DAD0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-4">Наш процесс</p>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold text-[#1C1C1A] mb-6">
            Как это работает
          </h1>
          <p className="font-body text-xl text-[#6B6560] leading-relaxed max-w-2xl mx-auto">
            Мы берём на себя все организационные вопросы, чтобы вы могли сосредоточиться на самом важном — быть рядом с близкими
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {steps.map((step, i) => (
            <StepItem key={step.num} step={step} i={i} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={faqRef} className="reveal text-center mb-12">
            <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1C1A]">
              Часто задаваемые вопросы
            </h2>
          </div>
          <div className="bg-[#F7F4EF] rounded-3xl border border-[#E2DAD0] px-6 sm:px-8">
            {faqs.map(item => (
              <FAQItem key={item.q} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Agent CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={agentRef} className="reveal bg-[#1C1C1A] text-white rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="font-display text-4xl font-semibold mb-4">Вы агент?</h2>
            <p className="font-body text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Подключитесь к платформе «Первый Час» и получайте заявки от семей в вашем городе. Бесплатная регистрация, быстрый старт.
            </p>
            <AgentForm />
          </div>
        </div>
      </section>
    </main>
  );
}

function AgentForm() {
  const [form, setForm] = useState({ name: '', phone: '', city: '', exp: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-[#3D6B4F] flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={28} className="text-white" />
        </div>
        <p className="font-body text-xl font-medium mb-2">Заявка получена!</p>
        <p className="font-body text-white/60">Мы свяжемся с вами в течение 24 часов</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
      <input
        type="text"
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        placeholder="Ваше имя"
        required
        className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-body text-white placeholder-white/40 focus:outline-none focus:border-white/50 text-sm"
      />
      <input
        type="tel"
        value={form.phone}
        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
        placeholder="+7 (___) ___-__-__"
        required
        className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-body text-white placeholder-white/40 focus:outline-none focus:border-white/50 text-sm"
      />
      <input
        type="text"
        value={form.city}
        onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
        placeholder="Ваш город"
        required
        className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-body text-white placeholder-white/40 focus:outline-none focus:border-white/50 text-sm"
      />
      <input
        type="text"
        value={form.exp}
        onChange={e => setForm(f => ({ ...f, exp: e.target.value }))}
        placeholder="Опыт работы (лет)"
        className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-body text-white placeholder-white/40 focus:outline-none focus:border-white/50 text-sm"
      />
      <Button type="submit" variant="white" size="lg" className="sm:col-span-2 justify-center gap-2">
        Подать заявку
        <ArrowRight size={18} />
      </Button>
    </form>
  );
}
