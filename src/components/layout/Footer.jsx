import { Link } from 'react-router-dom';
import { Star, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-full bg-[#3D6B4F] flex items-center justify-center">
                <Star size={16} className="fill-white text-white" />
              </div>
              <span className="font-display text-xl font-semibold tracking-wide">Первый Час</span>
            </Link>
            <p className="font-body text-sm text-white/60 leading-relaxed">
              Экстренная ритуальная служба. Персональный консьерж 24/7 — один звонок решает всё.
            </p>
            {/* Hotline */}
            <div className="mt-6 flex items-center gap-3 bg-white/5 rounded-2xl px-4 py-3 border border-white/10">
              <div className="w-8 h-8 rounded-full bg-[#3D6B4F] flex items-center justify-center flex-shrink-0">
                <Phone size={14} className="text-white" />
              </div>
              <div>
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-body">Горячая линия 24/7</div>
                <a href="tel:+79246300909" className="font-body font-semibold text-white hover:text-[#5A8C6A] transition-colors">
                  +7 (924) 630-09-09
                </a>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-body font-semibold text-white/80 text-sm uppercase tracking-widest mb-4">Сервис</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Главная' },
                { to: '/how-it-works', label: 'Как это работает' },
                { to: '/catalog', label: 'Каталог агентов' },
                { to: '/app-demo', label: 'Приложение' },
                { to: '/how-it-works#faq', label: 'Вопросы и ответы' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-body font-semibold text-white/80 text-sm uppercase tracking-widest mb-4">Компания</h4>
            <ul className="space-y-3">
              {[
                { label: 'О проекте' },
                { label: 'Агентам' },
                { label: 'Поддержка' },
                { label: 'Партнёрам' },
              ].map(({ label }) => (
                <li key={label}>
                  <span className="font-body text-sm text-white/60 hover:text-white transition-colors cursor-pointer">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-body font-semibold text-white/80 text-sm uppercase tracking-widest mb-4">Правовые</h4>
            <ul className="space-y-3">
              {[
                'Политика конфиденциальности',
                'Пользовательское соглашение',
                'Обработка данных',
                'Реквизиты',
              ].map(label => (
                <li key={label}>
                  <span className="font-body text-sm text-white/60 hover:text-white transition-colors cursor-pointer">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-white/40">
            © 2025 Первый час. Все права защищены.
          </p>
          <p className="font-body text-sm text-white/30 flex items-center gap-1.5">
            Сделано с <Heart size={12} className="fill-[#3D6B4F] text-[#3D6B4F]" /> для тех, кто рядом
          </p>
        </div>
      </div>
    </footer>
  );
}
