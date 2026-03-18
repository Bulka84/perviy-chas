import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Shield, Clock, Star } from 'lucide-react';
import Button from '../ui/Button';

export default function Hero() {
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/catalog' + (city ? `?city=${encodeURIComponent(city)}` : ''));
  };

  const stats = [
    { icon: Star, value: '1 200+', label: 'агентов' },
    { icon: MapPin, value: '47', label: 'городов' },
    { icon: Clock, value: '24/7', label: 'поддержка' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grain-overlay"
      style={{
        background: 'linear-gradient(145deg, #F7F4EF 0%, #EDE8E0 40%, #E8E0D5 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3D6B4F 0%, transparent 70%)' }}
      />
      <div className="absolute bottom-1/3 left-1/3 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #A67C52 0%, transparent 70%)' }}
      />

      {/* Illustration — abstract stars/constellation */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:flex items-center justify-center pointer-events-none select-none">
        <svg viewBox="0 0 500 500" className="w-full h-full opacity-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="380" cy="160" r="3" fill="#3D6B4F" />
          <circle cx="320" cy="240" r="5" fill="#3D6B4F" />
          <circle cx="420" cy="300" r="2.5" fill="#A67C52" />
          <circle cx="280" cy="340" r="4" fill="#3D6B4F" />
          <circle cx="350" cy="400" r="3" fill="#A67C52" />
          <circle cx="440" cy="200" r="6" fill="#5A8C6A" />
          <circle cx="260" cy="200" r="2" fill="#3D6B4F" />
          <circle cx="460" cy="370" r="3.5" fill="#3D6B4F" />
          <line x1="380" y1="160" x2="320" y2="240" stroke="#3D6B4F" strokeWidth="1" strokeDasharray="4 4"/>
          <line x1="320" y1="240" x2="420" y2="300" stroke="#3D6B4F" strokeWidth="1" strokeDasharray="4 4"/>
          <line x1="420" y1="300" x2="350" y2="400" stroke="#A67C52" strokeWidth="1" strokeDasharray="4 4"/>
          <line x1="440" y1="200" x2="380" y2="160" stroke="#3D6B4F" strokeWidth="1" strokeDasharray="4 4"/>
          <line x1="280" y1="340" x2="350" y2="400" stroke="#3D6B4F" strokeWidth="1" strokeDasharray="4 4"/>
          <line x1="320" y1="240" x2="280" y2="340" stroke="#3D6B4F" strokeWidth="1" strokeDasharray="4 4"/>
          {/* Large central star */}
          <g transform="translate(360, 260)">
            <path d="M0,-40 L9,-12 L38,-12 L15,5 L24,33 L0,17 L-24,33 L-15,5 L-38,-12 L-9,-12 Z"
              fill="none" stroke="#3D6B4F" strokeWidth="1.5" opacity="0.6"/>
          </g>
          {/* Small decorative stars */}
          <g transform="translate(270, 170)">
            <path d="M0,-16 L3.5,-5 L15,-5 L6,2 L9,13 L0,7 L-9,13 L-6,2 L-15,-5 L-3.5,-5 Z"
              fill="#A67C52" opacity="0.5"/>
          </g>
          <g transform="translate(450, 350)">
            <path d="M0,-12 L2.7,-3.7 L11.4,-3.7 L4.6,1.4 L7.1,9.7 L0,5 L-7.1,9.7 L-4.6,1.4 L-11.4,-3.7 L-2.7,-3.7 Z"
              fill="#3D6B4F" opacity="0.4"/>
          </g>
          {/* Gentle arc */}
          <path d="M200,450 Q350,250 480,100" stroke="#3D6B4F" strokeWidth="1" strokeDasharray="6 8" opacity="0.3"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-2xl">
          {/* Pill badge */}
          <div className="animate-fade-in animate-delay-100 inline-flex items-center gap-2 bg-[#3D6B4F]/10 text-[#3D6B4F] rounded-full px-4 py-1.5 text-sm font-body font-medium mb-8">
            <Shield size={13} />
            <span>Проверенные агенты · Работаем 24/7</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-[#1C1C1A] leading-[1.1] mb-6 animate-slide-up animate-delay-200">
            Мы рядом<br />
            <span className="text-[#3D6B4F]">в самый</span><br />
            трудный момент
          </h1>

          <p className="font-body text-lg sm:text-xl text-[#6B6560] leading-relaxed mb-10 max-w-lg animate-slide-up animate-delay-300">
            Профессиональная помощь в организации похорон — в течение часа. Проверенные агенты в вашем городе, без скрытых доплат.
          </p>

          {/* Search form */}
          <form
            onSubmit={handleSearch}
            className="animate-slide-up animate-delay-400 flex flex-col sm:flex-row gap-3 mb-10"
          >
            <div className="relative flex-1">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B6560]" size={18} />
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                placeholder="Введите ваш город"
                className="w-full pl-11 pr-4 py-4 bg-white rounded-full border border-[#E2DAD0] font-body text-[#1C1C1A] placeholder-[#6B6560]/60 focus:outline-none focus:border-[#3D6B4F] focus:ring-2 focus:ring-[#3D6B4F]/20 shadow-sm transition-all"
              />
            </div>
            <Button type="submit" size="lg" className="sm:flex-shrink-0 gap-2 ripple">
              Найти агента
              <ArrowRight size={18} />
            </Button>
          </form>

          {/* Stats */}
          <div className="animate-slide-up animate-delay-500 flex flex-wrap gap-6 sm:gap-10">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#3D6B4F]/10 flex items-center justify-center">
                  <Icon size={15} className="text-[#3D6B4F]" />
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-[#1C1C1A]">{value}</div>
                  <div className="font-body text-xs text-[#6B6560]">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
