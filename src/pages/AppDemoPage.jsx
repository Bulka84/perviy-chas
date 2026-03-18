import PhoneFrame from '../components/app-demo/PhoneFrame';
import ChildApp from '../components/app-demo/ChildApp';
import ParentApp from '../components/app-demo/ParentApp';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

export default function AppDemoPage() {
  useScrollRevealAll();

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[#F7F4EF]">
      {/* Header */}
      <section className="py-16 bg-white border-b border-[#E2DAD0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-body text-sm text-[#A67C52] uppercase tracking-widest mb-4">Прототип</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1C1A] mb-6">
            Приложение «Первый час»
          </h1>
          <p className="font-body text-lg sm:text-xl text-[#6B6560] leading-relaxed max-w-2xl mx-auto">
            Два приложения для всей семьи: полная функциональность для детей и максимально простой интерфейс для пожилых родителей
          </p>
        </div>
      </section>

      {/* Phone mockups */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-16">
            <PhoneFrame label="Приложение для детей">
              <ChildApp />
            </PhoneFrame>
            <PhoneFrame label="Приложение для родителей">
              <ParentApp />
            </PhoneFrame>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1C1A] mb-8">
            Ключевые функции
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#F7F4EF] rounded-2xl p-6 border border-[#E2DAD0]">
              <div className="font-display text-xl font-semibold text-[#3D6B4F] mb-2">Пинг «Я в порядке»</div>
              <p className="font-body text-sm text-[#6B6560]">Ежедневная проверка связи. Превращает приложение в привычку и обеспечивает DAU</p>
            </div>
            <div className="bg-[#F7F4EF] rounded-2xl p-6 border border-[#E2DAD0]">
              <div className="font-display text-xl font-semibold text-[#3D6B4F] mb-2">Экстренный вызов</div>
              <p className="font-body text-sm text-[#6B6560]">Одна кнопка — и консьерж на связи. Из любого экрана, в любое время</p>
            </div>
            <div className="bg-[#F7F4EF] rounded-2xl p-6 border border-[#E2DAD0]">
              <div className="font-display text-xl font-semibold text-[#3D6B4F] mb-2">Трекинг документов</div>
              <p className="font-body text-sm text-[#6B6560]">Полный прогресс по каждому этапу — от документов до наследства</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
