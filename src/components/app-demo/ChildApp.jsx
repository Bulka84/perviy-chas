import { useState } from 'react';
import {
  Home, ShoppingBag, FileText, MessageSquare, Phone, Shield,
  AlertTriangle, X, Check, Clock, ChevronRight, Send,
  Heart, Star, Wallet, Banknote, Scale, AlertCircle, BookOpen,
} from 'lucide-react';
import {
  quickActions, services, progressTrackers, documents,
  guides, ceremony, chatMessages,
} from '../../data/appDemo';

const iconMap = {
  Phone, FileText, MessageSquare, Shield, Clock, Wallet, Banknote,
  Scale, Home: Home, AlertCircle, BookOpen,
};

// ─── Bottom Navigation ─────────────────────────────────────────
function BottomNav({ activeTab, onTabChange, onSOS }) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Главная' },
    { id: 'services', icon: ShoppingBag, label: 'Услуги' },
    { id: 'sos', icon: null, label: 'SOS' },
    { id: 'documents', icon: FileText, label: 'Документы' },
    { id: 'chat', icon: MessageSquare, label: 'Чат' },
  ];

  return (
    <div className="flex items-end justify-around px-2 pb-6 pt-2 bg-white border-t border-[#E2DAD0] flex-shrink-0">
      {tabs.map(tab => {
        if (tab.id === 'sos') {
          return (
            <button
              key="sos"
              onClick={onSOS}
              className="w-14 h-14 -mt-7 rounded-full bg-red-500 flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors active:scale-95"
            >
              <Phone size={22} className="text-white" />
            </button>
          );
        }
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-0.5 px-2"
          >
            <Icon size={20} className={isActive ? 'text-[#A67C52]' : 'text-[#6B6560]'} />
            <span className={`text-[10px] font-body ${isActive ? 'text-[#A67C52] font-medium' : 'text-[#6B6560]'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Home Screen ────────────────────────────────────────────────
function HomeScreen({ onSOS }) {
  return (
    <div className="px-4 pt-4 pb-4 space-y-4">
      {/* Package status */}
      <div className="bg-[#3D6B4F] rounded-2xl p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <span className="font-body text-sm text-white/70">Ваш пакет</span>
          <span className="bg-white/20 text-white text-xs font-body px-2 py-0.5 rounded-full">Активен</span>
        </div>
        <div className="font-display text-xl font-semibold">Экстренный пакет</div>
        <div className="font-body text-sm text-white/70 mt-1">Консьерж-щит включён</div>
      </div>

      {/* Emergency button */}
      <button
        onClick={onSOS}
        className="w-full py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-body font-semibold text-base flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
      >
        <AlertTriangle size={18} />
        Экстренный вызов
      </button>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map(action => {
          const Icon = iconMap[action.icon] || Shield;
          return (
            <div
              key={action.label}
              className="bg-[#F7F4EF] rounded-xl p-3 flex items-center gap-2 border border-[#E2DAD0]"
            >
              <div className="w-8 h-8 rounded-lg bg-[#3D6B4F]/10 flex items-center justify-center flex-shrink-0">
                <Icon size={14} className="text-[#3D6B4F]" />
              </div>
              <span className="font-body text-xs text-[#1C1C1A] font-medium">{action.label}</span>
            </div>
          );
        })}
      </div>

      {/* Concierge card */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DAD0]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#A67C52] flex items-center justify-center text-white font-body font-semibold text-sm">
            АК
          </div>
          <div className="flex-1">
            <div className="font-body font-semibold text-sm text-[#1C1C1A]">Анна Козлова</div>
            <div className="font-body text-xs text-[#6B6560]">Ваш консьерж</div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="font-body text-xs text-green-600">Онлайн</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Services Screen ────────────────────────────────────────────
function ServicesScreen() {
  const categories = [...new Set(services.map(s => s.category))];

  return (
    <div className="px-4 pt-4 pb-4">
      <h2 className="font-display text-xl font-semibold text-[#1C1C1A] mb-4">Услуги</h2>
      {categories.map(cat => (
        <div key={cat} className="mb-5">
          <h3 className="font-body text-xs text-[#A67C52] uppercase tracking-wider mb-2">{cat}</h3>
          <div className="space-y-2">
            {services.filter(s => s.category === cat).map(svc => (
              <div key={svc.name} className="bg-[#F7F4EF] rounded-xl p-3 border border-[#E2DAD0] flex items-center justify-between">
                <div>
                  <div className="font-body text-sm font-medium text-[#1C1C1A]">{svc.name}</div>
                  <div className="font-body text-xs text-[#6B6560]">{svc.desc}</div>
                </div>
                <div className="font-body text-sm font-semibold text-[#3D6B4F] whitespace-nowrap ml-2">{svc.price}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Documents Screen ───────────────────────────────────────────
function DocumentsScreen() {
  const [subTab, setSubTab] = useState('progress');

  const subTabs = [
    { id: 'progress', label: 'Прогресс' },
    { id: 'documents', label: 'Документы' },
    { id: 'guides', label: 'Памятки' },
    { id: 'ceremony', label: 'Церемония' },
  ];

  return (
    <div className="px-4 pt-4 pb-4">
      <h2 className="font-display text-xl font-semibold text-[#1C1C1A] mb-3">Документы</h2>

      {/* Sub tabs */}
      <div className="flex gap-1 mb-4 overflow-x-auto">
        {subTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id)}
            className={`font-body text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              subTab === tab.id
                ? 'bg-[#3D6B4F] text-white'
                : 'bg-[#F0EBE3] text-[#6B6560] hover:bg-[#E2DAD0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {subTab === 'progress' && <ProgressContent />}
      {subTab === 'documents' && <DocumentsContent />}
      {subTab === 'guides' && <GuidesContent />}
      {subTab === 'ceremony' && <CeremonyContent />}
    </div>
  );
}

function ProgressContent() {
  return (
    <div className="space-y-4">
      {progressTrackers.map(tracker => (
        <div key={tracker.title} className="bg-white rounded-xl p-3 border border-[#E2DAD0]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-body text-sm font-medium text-[#1C1C1A]">{tracker.title}</span>
            <span className="font-body text-xs text-[#6B6560]">{tracker.done}/{tracker.total}</span>
          </div>
          <div className="w-full h-1.5 bg-[#E2DAD0] rounded-full mb-3">
            <div
              className="h-full bg-[#3D6B4F] rounded-full transition-all"
              style={{ width: `${(tracker.done / tracker.total) * 100}%` }}
            />
          </div>
          <div className="space-y-1.5">
            {tracker.items.map(item => (
              <div key={item.text} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                  item.status === 'done' ? 'bg-[#3D6B4F]' :
                  item.status === 'current' ? 'bg-[#A67C52]' : 'bg-[#E2DAD0]'
                }`}>
                  {item.status === 'done' && <Check size={10} className="text-white" />}
                  {item.status === 'current' && <Clock size={10} className="text-white" />}
                </div>
                <span className={`font-body text-xs ${
                  item.status === 'done' ? 'text-[#6B6560] line-through' :
                  item.status === 'current' ? 'text-[#1C1C1A] font-medium' : 'text-[#6B6560]'
                }`}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DocumentsContent() {
  const statusLabels = {
    active: { text: 'Активен', color: 'bg-green-100 text-green-700' },
    pending: { text: 'Ожидает', color: 'bg-yellow-100 text-yellow-700' },
    received: { text: 'Получен', color: 'bg-blue-100 text-blue-700' },
    in_progress: { text: 'В работе', color: 'bg-[#A67C52]/10 text-[#A67C52]' },
  };

  return (
    <div className="space-y-2">
      {documents.map(doc => {
        const status = statusLabels[doc.status];
        return (
          <div key={doc.name} className="bg-white rounded-xl p-3 border border-[#E2DAD0] flex items-center justify-between">
            <div>
              <div className="font-body text-sm font-medium text-[#1C1C1A]">{doc.name}</div>
              {doc.date && <div className="font-body text-xs text-[#6B6560]">{doc.date}</div>}
            </div>
            <span className={`font-body text-xs px-2 py-0.5 rounded-full ${status.color}`}>
              {status.text}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function GuidesContent() {
  const categories = [...new Set(guides.map(g => g.category))];

  return (
    <div>
      {categories.map(cat => (
        <div key={cat} className="mb-4">
          <h4 className="font-body text-xs text-[#A67C52] uppercase tracking-wider mb-2">{cat}</h4>
          <div className="space-y-1.5">
            {guides.filter(g => g.category === cat).map(guide => (
              <div key={guide.title} className="bg-white rounded-xl p-3 border border-[#E2DAD0] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen size={14} className="text-[#3D6B4F]" />
                  <span className="font-body text-sm text-[#1C1C1A]">{guide.title}</span>
                </div>
                <ChevronRight size={14} className="text-[#6B6560]" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CeremonyContent() {
  const pct = Math.round((ceremony.donations.amount / ceremony.donations.goal) * 100);

  return (
    <div className="space-y-4">
      {/* Invites */}
      <div className="bg-white rounded-xl p-3 border border-[#E2DAD0]">
        <div className="font-body text-sm font-medium text-[#1C1C1A] mb-1">Приглашения</div>
        <div className="font-body text-xs text-[#6B6560]">
          Отправлено {ceremony.invites.sent} из {ceremony.invites.total}
        </div>
        <div className="w-full h-1.5 bg-[#E2DAD0] rounded-full mt-2">
          <div className="h-full bg-[#3D6B4F] rounded-full" style={{ width: `${(ceremony.invites.sent / ceremony.invites.total) * 100}%` }} />
        </div>
      </div>

      {/* Donations */}
      <div className="bg-white rounded-xl p-3 border border-[#E2DAD0]">
        <div className="font-body text-sm font-medium text-[#1C1C1A] mb-1">Пожертвования</div>
        <div className="font-body text-xs text-[#6B6560]">
          {ceremony.donations.amount.toLocaleString()} ₽ из {ceremony.donations.goal.toLocaleString()} ₽ ({pct}%)
        </div>
        <div className="w-full h-1.5 bg-[#E2DAD0] rounded-full mt-2">
          <div className="h-full bg-[#A67C52] rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Ceremony checklist */}
      <div className="bg-white rounded-xl p-3 border border-[#E2DAD0]">
        <div className="font-body text-sm font-medium text-[#1C1C1A] mb-2">Чек-лист церемонии</div>
        <div className="space-y-1.5">
          {ceremony.checklist.map(item => (
            <div key={item.text} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded flex items-center justify-center ${
                item.done ? 'bg-[#3D6B4F]' : 'border border-[#E2DAD0]'
              }`}>
                {item.done && <Check size={10} className="text-white" />}
              </div>
              <span className={`font-body text-xs ${item.done ? 'text-[#6B6560] line-through' : 'text-[#1C1C1A]'}`}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Memorial page button */}
      <button className="w-full py-3 bg-[#3D6B4F] text-white rounded-xl font-body font-medium text-sm flex items-center justify-center gap-2">
        <Heart size={14} />
        Страница памяти
      </button>
    </div>
  );
}

// ─── Chat Screen ────────────────────────────────────────────────
function ChatScreen() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto phone-scroll px-4 pt-4 pb-2 space-y-3">
        {chatMessages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] rounded-2xl px-3 py-2 ${
              msg.from === 'user'
                ? 'bg-[#3D6B4F] text-white rounded-br-sm'
                : 'bg-[#F0EBE3] text-[#1C1C1A] rounded-bl-sm'
            }`}>
              {msg.from === 'concierge' && (
                <div className="font-body text-xs font-medium text-[#A67C52] mb-0.5">{msg.name}</div>
              )}
              <p className="font-body text-sm">{msg.text}</p>
              <div className={`font-body text-[10px] mt-1 text-right ${
                msg.from === 'user' ? 'text-white/60' : 'text-[#6B6560]'
              }`}>{msg.time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-[#E2DAD0] flex items-center gap-2">
        <input
          type="text"
          placeholder="Написать сообщение..."
          className="flex-1 bg-[#F7F4EF] rounded-full px-4 py-2 font-body text-sm text-[#1C1C1A] placeholder-[#6B6560]/60 border border-[#E2DAD0] outline-none focus:border-[#3D6B4F]"
        />
        <button className="w-9 h-9 rounded-full bg-[#3D6B4F] flex items-center justify-center flex-shrink-0">
          <Send size={14} className="text-white" />
        </button>
      </div>
    </div>
  );
}

// ─── Emergency Overlay ──────────────────────────────────────────
function EmergencyOverlay({ onClose }) {
  return (
    <div className="absolute inset-0 z-10 bg-red-600/95 flex flex-col items-center justify-center px-8">
      {/* Pulse rings */}
      <div className="relative mb-8">
        <div className="absolute inset-0 w-32 h-32 rounded-full bg-white/20 animate-pulse-ring" />
        <div className="absolute inset-0 w-32 h-32 rounded-full bg-white/10 animate-pulse-ring" style={{ animationDelay: '0.5s' }} />
        <div className="w-32 h-32 rounded-full bg-white/30 flex items-center justify-center">
          <Phone size={40} className="text-white" />
        </div>
      </div>

      <h2 className="font-display text-3xl font-semibold text-white mb-2">Экстренный вызов</h2>
      <p className="font-body text-white/80 text-center mb-8">
        Консьерж свяжется с вами в течение 30 секунд
      </p>

      <button
        onClick={onClose}
        className="flex items-center gap-2 text-white/70 hover:text-white font-body text-sm transition-colors"
      >
        <X size={16} />
        Отменить вызов
      </button>
    </div>
  );
}

// ─── Main ChildApp Component ────────────────────────────────────
export default function ChildApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [showEmergency, setShowEmergency] = useState(false);

  return (
    <div className="flex flex-col h-full relative">
      {/* Screen content */}
      <div className="flex-1 overflow-y-auto phone-scroll bg-[#F7F4EF]">
        {activeTab === 'home' && <HomeScreen onSOS={() => setShowEmergency(true)} />}
        {activeTab === 'services' && <ServicesScreen />}
        {activeTab === 'documents' && <DocumentsScreen />}
        {activeTab === 'chat' && <ChatScreen />}
      </div>

      {/* Bottom nav */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSOS={() => setShowEmergency(true)}
      />

      {/* Emergency overlay */}
      {showEmergency && <EmergencyOverlay onClose={() => setShowEmergency(false)} />}
    </div>
  );
}
