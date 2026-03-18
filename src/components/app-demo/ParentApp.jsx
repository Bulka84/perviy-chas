import { useState } from 'react';
import { Heart, Check, AlertTriangle, MessageCircle } from 'lucide-react';

export default function ParentApp() {
  const [okPressed, setOkPressed] = useState(false);

  const handleOk = () => {
    if (okPressed) return;
    setOkPressed(true);
  };

  const handleSOS = () => {
    alert('Экстренный вызов отправлен! Консьерж свяжется в течение 30 секунд.');
  };

  return (
    <div className="h-full flex flex-col items-center justify-center px-8 bg-[#F7F4EF]">
      {/* I'm OK button */}
      <button
        onClick={handleOk}
        className={`w-[200px] h-[200px] rounded-full flex flex-col items-center justify-center shadow-lg transition-all duration-300 active:scale-95 mb-4 ${
          okPressed
            ? 'bg-[#4A7C59] scale-95'
            : 'bg-[#3D6B4F] hover:bg-[#5A8C6A]'
        }`}
      >
        {okPressed ? (
          <>
            <Check size={48} className="text-white mb-1" />
            <span className="font-body text-sm text-white/90">Отправлено</span>
          </>
        ) : (
          <>
            <Heart size={48} className="text-white mb-1" />
            <span className="font-display text-xl font-semibold text-white">Я в порядке</span>
          </>
        )}
      </button>

      <p className="font-body text-sm text-[#6B6560] mb-8 text-center h-5">
        {okPressed ? 'Ирина получила уведомление' : 'Нажмите, чтобы сообщить'}
      </p>

      {/* SOS */}
      <button
        onClick={handleSOS}
        className="w-full py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-body font-semibold text-lg flex items-center justify-center gap-2 transition-colors mb-3"
      >
        <AlertTriangle size={20} />
        Вызвать помощь
      </button>

      {/* Write to Irina */}
      <button className="w-full py-4 bg-white border border-[#E2DAD0] text-[#1C1C1A] rounded-2xl font-body font-medium text-lg flex items-center justify-center gap-2 hover:bg-[#F0EBE3] transition-colors">
        <MessageCircle size={20} className="text-[#6B6560]" />
        Написать Ирине
      </button>
    </div>
  );
}
