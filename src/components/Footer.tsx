import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { Instagram, MessageCircle, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Início', href: '#hero', aria: 'Ir para o início' },
    { name: 'Sobre', href: '#sobre', aria: 'Sobre a clínica e a Dra. Bruna' },
    { name: 'Especialidades', href: '#especialidades', aria: 'Especialidades de Ortodontia e Odontopediatria' },
    { name: 'Depoimentos', href: '#depoimentos', aria: 'Depoimentos de pacientes' },
    { name: 'Contato', href: '#contato', aria: 'Informações de contato e agendamento' },
  ];

  return (
    <footer
      id="main-footer"
      className="relative bg-[#070210] border-t border-purple-900/30 pt-16 pb-12 overflow-hidden text-gray-400"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a
              id="footer-brand-link"
              href="#hero"
              aria-label="Ir para o topo da página"
              className="flex items-center gap-3 mb-4 group"
            >
              <div className="w-10 h-10 rounded-full border border-purple-500/50 shadow-sm">
                <img
                  id="footer-logo-image"
                  src={CLINIC_IMAGES.logo}
                  alt="Dra. Bruna Fuzer Logo"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-full bg-[#0a0411]"
                  width="40"
                  height="40"
                />
              </div>
              <div>
                <span className="block font-bold text-lg text-white font-['Syne']">
                  DRA. BRUNA <span className="text-purple-400">FUZER</span>
                </span>
                <span className="block text-[10px] text-purple-400 font-medium tracking-widest uppercase">
                  Odontologia Premium
                </span>
              </div>
            </a>

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Excelência e acolhimento em Ortodontia e Odontopediatria em Santa Maria, RS. Cuidado integral para o sorriso de toda a família.
            </p>

            <div className="text-xs text-gray-400 font-mono space-y-1">
              <div>Responsável Técnica: <strong className="text-gray-200">Bruna Bedinoto Fuzer</strong></div>
              <div>Inscrição no Conselho: <strong className="text-purple-400">CRO/RS 30766</strong></div>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3">
            <span className="block text-xs font-bold uppercase tracking-widest text-white mb-4 font-['Syne']">
              Navegação
            </span>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`footer-nav-${link.name.toLowerCase()}`}
                    href={link.href}
                    aria-label={link.aria}
                    className="text-sm text-gray-300 hover:text-purple-400 hover:translate-x-1 inline-block transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-purple-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Social & Contacts (2 cols) */}
          <div className="lg:col-span-2">
            <span className="block text-xs font-bold uppercase tracking-widest text-white mb-4 font-['Syne']">
              Redes & Contato
            </span>
            <div className="flex flex-col gap-3">
              <a
                id="footer-instagram-link"
                href={CLINIC_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acessar Instagram da Dra. Bruna Fuzer (@brunafuzer)"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white group transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </div>
                <span>Instagram</span>
              </a>

              <a
                id="footer-whatsapp-link"
                href={CLINIC_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir conversa no WhatsApp"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white group transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Col 4: Mini-Mapa & Address (3 cols) */}
          <div className="lg:col-span-3">
            <span className="block text-xs font-bold uppercase tracking-widest text-white mb-4 font-['Syne']">
              Mini-Mapa & Endereço
            </span>
            <div className="bg-white/5 p-3 rounded-2xl border border-white/10 mb-3 shadow-md">
              <a
                id="footer-minimap-link"
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver localização da clínica no Google Maps"
                className="block relative rounded-xl overflow-hidden aspect-[16/9] group"
              >
                <iframe
                  id="footer-minimap-iframe"
                  title="Mini mapa de localização da Clínica Dra. Bruna Fuzer"
                  src="https://maps.google.com/maps?q=-29.6851643,-53.8133313&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 pointer-events-none filter invert-[0.9] hue-rotate-[240deg]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-purple-950/40 group-hover:bg-transparent flex items-center justify-center transition-colors">
                  <span className="text-[11px] font-bold text-white bg-purple-600 px-2.5 py-1 rounded-full border border-purple-400/40 shadow-sm">
                    Abrir Mapa ↗
                  </span>
                </div>
              </a>
            </div>
            <p className="text-xs text-gray-400 leading-tight">
              {CLINIC_DATA.address.fullAddress}
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            &copy; 2026 Dra. Bruna Fuzer. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              id="footer-privacy-link"
              onClick={() => onOpenLegalModal('privacy')}
              aria-label="Abrir Política de Privacidade"
              className="hover:text-purple-400 underline decoration-purple-500/50 underline-offset-2 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-purple-400"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              id="footer-terms-link"
              onClick={() => onOpenLegalModal('terms')}
              aria-label="Abrir Termos de Uso"
              className="hover:text-purple-400 underline decoration-purple-500/50 underline-offset-2 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-purple-400"
            >
              Termos de Uso
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar para o topo da página"
            className="flex items-center gap-1.5 text-purple-300 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-purple-400"
          >
            <span>Topo</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
};
