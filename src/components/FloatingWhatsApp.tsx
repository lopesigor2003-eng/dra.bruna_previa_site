import React, { useState } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { MessageCircle, X, Send } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickText, setQuickText] = useState('');

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    const message = quickText.trim()
      ? `Olá Dra. Bruna! ${quickText.trim()}`
      : 'Olá, gostaria de agendar uma consulta com a Dra. Bruna Fuzer.';
    window.open(`https://wa.me/5555991889429?text=${encodeURIComponent(message)}`, '_blank');
    setIsOpen(false);
    setQuickText('');
  };

  return (
    <aside
      id="floating-whatsapp-widget"
      aria-label="Atendimento Rápido WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end"
    >
      {/* Quick Chat Popup */}
      {isOpen && (
        <div
          id="floating-chat-popover"
          className="mb-3 w-80 sm:w-96 bg-[#0d0618] p-5 rounded-3xl border border-white/10 shadow-2xl text-white animate-fade-in backdrop-blur-xl"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0d0618]" />
              </div>
              <div>
                <span className="block text-sm font-bold font-['Syne']">Dra. Bruna Fuzer</span>
                <span className="block text-[11px] text-emerald-400 font-medium">Online para Agendamentos</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar popover do WhatsApp"
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-xs text-gray-300 leading-relaxed mb-3">
            👋 Olá! Como podemos ajudar você hoje? Envie uma mensagem para agendar sua avaliação ou tirar dúvidas.
          </div>

          <form onSubmit={handleQuickSend} className="space-y-2">
            <input
              type="text"
              placeholder="Digite sua mensagem..."
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-800/40 text-white placeholder-gray-500 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem para o WhatsApp da Dra. Bruna Fuzer"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Conversar no WhatsApp</span>
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        id="btn-floating-whatsapp-trigger"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Fechar atendimento WhatsApp' : 'Abrir atendimento WhatsApp com Dra. Bruna Fuzer'}
        aria-expanded={isOpen}
        className="relative group p-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-950/80 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 flex items-center justify-center"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-300 border-2 border-[#0a0411]"></span>
        </span>
        <MessageCircle className="w-7 h-7 text-white" aria-hidden="true" />
      </button>
    </aside>
  );
};
