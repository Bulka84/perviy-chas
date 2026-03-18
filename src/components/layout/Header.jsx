import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Star, Phone } from 'lucide-react';
import Button from '../ui/Button';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Главная' },
    { to: '/how-it-works', label: 'Как это работает' },
    { to: '/catalog', label: 'Каталог агентов' },
    { to: '/app-demo', label: 'Приложение' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#E2DAD0]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-[#3D6B4F] flex items-center justify-center flex-shrink-0 group-hover:bg-[#5A8C6A] transition-colors">
              <Star size={16} className="fill-white text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[#3D6B4F] text-xl font-semibold tracking-wide">
                Первый Час
              </span>
              <span className="font-body text-[#6B6560] text-[10px] tracking-widest uppercase">
                Экстренная ритуальная служба
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `font-body text-sm font-medium transition-colors duration-200 relative group ${
                    isActive ? 'text-[#3D6B4F]' : 'text-[#6B6560] hover:text-[#3D6B4F]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-[#3D6B4F] transition-all duration-200 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Button
              as="a"
              href="tel:+79246300909"
              size="sm"
              className="hidden md:inline-flex gap-1.5"
            >
              <Phone size={14} />
              Оформить защиту
            </Button>
            <button
              className="md:hidden p-2 text-[#6B6560] hover:text-[#3D6B4F] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-[#E2DAD0] px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `font-body px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F0EBE3] text-[#3D6B4F]'
                      : 'text-[#6B6560] hover:bg-[#F7F4EF] hover:text-[#3D6B4F]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <Button
            as="a"
            href="tel:+79246300909"
            size="md"
            className="w-full mt-3 gap-1.5 justify-center"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={14} />
            Оформить защиту
          </Button>
        </div>
      </div>
    </header>
  );
}
