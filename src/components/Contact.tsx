import React, { useState } from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { MessageCircle, MapPin, Clock, Instagram, CreditCard, Send, Sparkles, Phone, ShieldCheck, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Ortodontia (Aparelhos)');
  const [preferredPeriod, setPreferredPeriod] = useState('Manhã (09:00 - 12:00)');
  const [customMessage, setCustomMessage] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá Dra. Bruna! Meu nome é *${patientName.trim() || 'Paciente'}*.\nTelefone/Contato: ${patientPhone || 'Não informado'}\nTratamento de interesse: *${selectedSpecialty}*\nMelhor período: *${preferredPeriod}*\n${customMessage ? `Observações: ${customMessage}\n` : ''}Gostaria de agendar uma consulta na sua clínica!`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5555991889429?text=${encoded}`, '_blank');
  };

  return (
    <section
      id="contato"
      aria-label="Entre em Contato e Agende sua Consulta"
      className="relative py-20 md:py-28 bg-[#0d0618] border-t border-purple-900/30 overflow-hidden"
    >
      {/* Ambient background lights */}
      <div
        className="absolute top-1/3 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>Atendimento Personalizado</span>
          </div>
          <h2
            id="contato-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-['Syne'] mb-4"
          >
            Entre em Contato e Agende sua Consulta
          </h2>
          <h3
            id="contato-subtitle"
            className="text-lg sm:text-xl font-medium text-purple-300 font-['Plus_Jakarta_Sans']"
          >
            Estamos Prontos para Atendê-lo
          </h3>
        </div>

        {/* Top Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* WhatsApp Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-500/30 shadow-lg">
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">
                WhatsApp Direto
              </span>
              <span className="block text-lg font-bold text-white mb-2">
                {CLINIC_DATA.phoneDisplay}
              </span>
              <p className="text-xs text-gray-400">
                Resposta rápida para agendamentos e esclarecimento de dúvidas.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <a
                id="contact-btn-whatsapp-card"
                href={CLINIC_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir conversa no WhatsApp com a Dra. Bruna Fuzer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Iniciar WhatsApp</span>
              </a>
              <a
                id="contact-btn-tel-card"
                href={`tel:${CLINIC_DATA.phoneWhatsapp}`}
                aria-label={`Ligar para ${CLINIC_DATA.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-1 text-xs text-purple-300 hover:text-white py-1 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ligar diretamente</span>
              </a>
            </div>
          </div>

          {/* Instagram Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-pink-500/20 text-pink-300 flex items-center justify-center mb-4 border border-pink-500/30 shadow-lg">
                <Instagram className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">
                Rede Social
              </span>
              <span className="block text-lg font-bold text-white mb-2">
                {CLINIC_DATA.instagramHandle}
              </span>
              <p className="text-xs text-gray-400">
                Acompanhe dicas de saúde bucal, bastidores e casos clínicos.
              </p>
            </div>
            <div className="mt-6">
              <a
                id="contact-btn-instagram-card"
                href={CLINIC_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acessar Instagram da Dra. Bruna Fuzer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 border border-purple-400/30 transition-all shadow-[0_0_15px_rgba(147,51,234,0.4)]"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Visitar Instagram</span>
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-4 border border-purple-500/30 shadow-lg">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">
                Endereço
              </span>
              <span className="block text-sm font-bold text-white mb-2 leading-snug">
                {CLINIC_DATA.address.fullAddress}
              </span>
              <p className="text-xs text-gray-400">
                Localização central com fácil acesso e acessibilidade.
              </p>
            </div>
            <div className="mt-6">
              <a
                id="contact-btn-maps-card"
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização no Google Maps"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold text-purple-200 hover:text-white bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/20 transition-all"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Ver Rota no Maps</span>
              </a>
            </div>
          </div>

          {/* Working Hours Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-4 border border-purple-500/30 shadow-lg">
                <Clock className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">
                Horário de Atendimento
              </span>
              <span className="block text-sm font-bold text-white mb-1">
                {CLINIC_DATA.workingHours.days}
              </span>
              <span className="block text-lg font-bold text-purple-300 mb-2">
                {CLINIC_DATA.workingHours.hours}
              </span>
              <p className="text-xs text-gray-400">
                Atendimentos com horário marcado para maior conforto.
              </p>
            </div>
            <div className="mt-6">
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-purple-900/30 border border-purple-500/20 text-[11px] text-emerald-400 font-semibold w-full justify-center">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Agendamentos Abertos</span>
              </div>
            </div>
          </div>

        </div>

        {/* Interactive Booking Form & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Quick WhatsApp Form (6 cols) */}
          <div className="lg:col-span-6 bg-white/5 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-bold text-white font-['Syne']">
                    Agendamento Rápido
                  </h4>
                  <p className="text-xs text-purple-300 font-medium">
                    Preencha os dados e confirme pelo WhatsApp
                  </p>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4 mt-6">
                <div>
                  <label htmlFor="patient-name" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                    Seu Nome Completo *
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    placeholder="Ex: Maria Silva"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="patient-phone" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    placeholder="Ex: (55) 99999-9999"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="patient-specialty" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                      Especialidade
                    </label>
                    <select
                      id="patient-specialty"
                      value={selectedSpecialty}
                      onChange={(e) => setSelectedSpecialty(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                    >
                      <option value="Ortodontia (Aparelhos)">Ortodontia (Aparelhos)</option>
                      <option value="Odontopediatria (Crianças)">Odontopediatria (Crianças)</option>
                      <option value="Avaliação Geral / Consulta">Avaliação Geral / Consulta</option>
                      <option value="Alinhadores Invisíveis">Alinhadores Invisíveis</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="patient-period" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                      Preferência de Horário
                    </label>
                    <select
                      id="patient-period"
                      value={preferredPeriod}
                      onChange={(e) => setPreferredPeriod(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                    >
                      <option value="Manhã (09:00 - 12:00)">Manhã (09:00 - 12:00)</option>
                      <option value="Tarde (13:30 - 17:00)">Tarde (13:30 - 17:00)</option>
                      <option value="Sábado (09:00 - 12:00)">Sábado (09:00 - 12:00)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="patient-custom-message" className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                    Mensagem ou Dúvida (Opcional)
                  </label>
                  <textarea
                    id="patient-custom-message"
                    rows={2}
                    placeholder="Conte-nos brevemente o que você busca..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-950/40 border border-purple-800/40 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  id="btn-submit-appointment-form"
                  type="submit"
                  aria-label="Enviar solicitação de agendamento via WhatsApp"
                  className="w-full py-4 px-6 rounded-xl text-base font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)] border border-purple-400/30 hover:scale-[1.01] active:scale-95 transition-all duration-200 flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5 text-white" aria-hidden="true" />
                  <span>Enviar Mensagem via WhatsApp</span>
                </button>
              </form>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Seus dados são protegidos e tratados com total confidencialidade.</span>
            </div>
          </div>

          {/* Interactive Map & Clinic Location Visual (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Interactive Google Maps Embed */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative flex-1 min-h-[320px] flex flex-col">
              <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" aria-hidden="true" />
                  <span className="text-xs font-bold text-white">Localização Exata no Google Maps</span>
                </div>
                <a
                  id="btn-open-maps-direct"
                  href={CLINIC_DATA.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir mapa ampliado no Google Maps"
                  className="text-xs text-purple-300 hover:text-white underline font-semibold"
                >
                  Ver no Google Maps ↗
                </a>
              </div>
              
              <div className="w-full flex-1 min-h-[260px] relative bg-[#0a0411]">
                <iframe
                  id="google-maps-iframe"
                  title="Localização da Clínica Odontológica Dra. Bruna Fuzer em Santa Maria - RS"
                  src="https://maps.google.com/maps?q=Dra+Bruna+Fuzer+Santa+Maria+RS&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 absolute inset-0 filter invert-[0.9] hue-rotate-[240deg] brightness-[0.9] contrast-[1.1]"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Clinic Location Photo */}
            <div className="bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-xl flex items-center gap-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-[#0a0411] border border-purple-500/30">
                <img
                  id="contact-clinic-photo"
                  src={CLINIC_IMAGES.clinicLocation}
                  alt="Fachada e instalação da Clínica Dra. Bruna Fuzer em Santa Maria"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  width="96"
                  height="96"
                />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest font-bold text-purple-400 mb-1">
                  Localização Privilegiada
                </span>
                <h5 className="text-sm font-bold text-white">
                  R. Duque de Caxias, 816 - Centro
                </h5>
                <p className="text-xs text-gray-400 mt-1">
                  Santa Maria - RS • Próximo aos principais pontos da cidade, com fácil estacionamento e acessibilidade.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Payments and Planning Info Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Payment Methods */}
          <article
            id="contato-formas-pagamento-card"
            className="bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                <CreditCard className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3
                id="contato-pagamentos-title"
                className="text-xl font-bold text-white font-['Syne']"
              >
                Formas de Pagamento
              </h3>
            </div>
            
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
              Aceitamos Cartão de Crédito, Cartão de Débito e Pagamentos por dispositivo móvel via NFC (aproximação).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-white/10">
              {CLINIC_DATA.paymentMethods.map((method, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                  <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" aria-hidden="true" />
                  <span>{method}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Planning & Appointments */}
          <article
            id="contato-agendamento-card"
            className="bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3
                id="contato-agendamento-title"
                className="text-xl font-bold text-white font-['Syne']"
              >
                Agendamento
              </h3>
            </div>
            
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
              É necessário e recomendado agendar sua consulta previamente para garantir o melhor atendimento.
            </p>

            <div className="p-3.5 rounded-2xl bg-purple-900/20 border border-purple-500/10 text-xs text-gray-300 leading-relaxed">
              <span className="font-semibold text-white block mb-1">⏰ Pontualidade e Cuidado Exclusivo</span>
              Nossa agenda é organizada para evitar salas de espera cheias, assegurando tempo de consulta integral com a Dra. Bruna Fuzer.
            </div>
          </article>

        </div>

      </div>
    </section>
  );
};
