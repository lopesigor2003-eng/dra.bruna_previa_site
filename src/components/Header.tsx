import React, { useState, useEffect } from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { MessageCircle, Menu, X, Calendar, Sparkles } from 'lucide-react';

interface HeaderProps {
  onBookClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#hero', aria: 'Ir para o início da página' },
    { name: 'Sobre', href: '#sobre', aria: 'Conheça a história e estrutura da clínica' },
    { name: 'Especialidades', href: '#especialidades', aria: 'Conheça nossos tratamentos de Ortodontia e Odontopediatria' },
    { name: 'Equipe', href: '#equipe', aria: 'Conheça a Dra. Bruna Fuzer' },
    { name: 'Depoimentos', href: '#depoimentos', aria: 'Veja o que nossos pacientes dizem' },
    { name: 'Contato', href: '#contato', aria: 'Informações de contato, localização e horários' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-header py-3 shadow-lg shadow-purple-950/30'
          : 'bg-[#0a0411]/60 backdrop-blur-md py-4 border-b border-purple-900/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="header-logo-link"
            href="#hero"
            aria-label="Ir para a seção principal da Dra. Bruna Fuzer"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-lg p-1"
          >
            <div className="relative w-10 h-10 rounded-full border border-purple-500/50 shadow-[0_0_10px_rgba(188,19,254,0.3)] group-hover:scale-105 transition-transform duration-300">
              <img
                id="header-logo-image"
                src={CLINIC_IMAGES.logo}
                alt="Logo Dra. Bruna Fuzer"
                className="w-full h-full object-cover rounded-full bg-[#0a0411]"
                width="40"
                height="40"
              />
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-400"></span>
              </span>
            </div>
            <div>
              <span className="block font-bold text-lg tracking-tight text-white font-['Syne']">
                DRA. BRUNA <span className="text-purple-400">FUZER</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-purple-300/80 font-medium">
                Odontologia Premium
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            id="desktop-navigation"
            aria-label="Navegação Principal"
            className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-5 py-1.5 backdrop-blur-md"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase()}`}
                href={link.href}
                aria-label={link.aria}
                className="px-3.5 py-1.5 text-sm font-medium text-gray-200 hover:text-purple-400 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="header-cta-whatsapp"
              href={CLINIC_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar consulta via WhatsApp com a Dra. Bruna Fuzer"
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)] border border-purple-400/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
              <span>Agendar Consulta</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-xl text-purple-200 hover:text-white bg-purple-950/60 border border-purple-800/50 hover:bg-purple-900/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="lg:hidden fixed inset-x-0 top-[65px] bg-[#0a0411]/95 border-b border-purple-900/40 backdrop-blur-2xl px-6 py-6 shadow-2xl transition-all"
        >
          <nav aria-label="Navegação Mobile" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-nav-${link.name.toLowerCase()}`}
                href={link.href}
                aria-label={link.aria}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-medium text-gray-200 hover:text-purple-400 hover:bg-purple-900/30 rounded-xl transition-colors flex items-center justify-between border-b border-purple-950/60 last:border-0"
              >
                <span>{link.name}</span>
                <span className="text-purple-400 text-xs font-mono">→</span>
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-purple-800/30 flex flex-col gap-3">
              <a
                id="mobile-menu-whatsapp-btn"
                href={CLINIC_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agendar Consulta via WhatsApp"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-white font-semibold bg-purple-600 hover:bg-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)] border border-purple-400/30 text-center"
              >
                <MessageCircle className="w-5 h-5 text-white" aria-hidden="true" />
                <span>Agendar Consulta via WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
