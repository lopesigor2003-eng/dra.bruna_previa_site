import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { Star, MessageCircle, ShieldCheck, HeartHandshake, Award, Sparkles, Clock, MapPin } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      aria-label="Seção Principal de Boas-Vindas"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-[#0a0411] radial-purple-aura bg-luxury-grid"
    >
      {/* Decorative ambient neon orbs */}
      <div
        className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -right-20 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* 5-Star Highlight Badge */}
            <div
              id="hero-rating-badge"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-purple-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm shadow-purple-950/40 backdrop-blur-md"
            >
              <div className="flex items-center text-yellow-400 gap-0.5" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white font-bold">5 estrelas</span>
              <span className="text-purple-300/40">•</span>
              <span className="text-purple-300 text-xs font-medium tracking-wider uppercase">+15 Avaliações Premium</span>
              <span className="bg-purple-500/20 text-purple-200 border border-purple-500/30 px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider">
                Santa Maria - RS
              </span>
            </div>

            {/* Strict Single H1 */}
            <h1
              id="hero-main-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.9rem] xl:text-[3.25rem] font-extrabold text-white leading-[1.15] tracking-tight font-['Syne'] mb-6"
            >
              Dra. Bruna Fuzer: <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-200 to-white text-neon-glow">
                Odontologia Premium
              </span>{' '}
              em Santa Maria <br />
              <span className="text-purple-200/90 font-light font-['Cormorant_Garamond'] italic text-3xl sm:text-4xl lg:text-5xl">
                Seu Sorriso, Nossa Prioridade.
              </span>
            </h1>

            {/* Subtitle / Value Message */}
            <p
              id="hero-subtitle"
              className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-normal max-w-2xl mb-8"
            >
              Dra. Bruna Fuzer oferece ortodontia e odontopediatria com atendimento humanizado, tecnologia de ponta e resultados excepcionais para toda a família.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <a
                id="hero-cta-whatsapp-primary"
                href={CLINIC_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agendar consulta via WhatsApp"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-[#0a0411] bg-white hover:bg-purple-100 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 text-center"
              >
                <MessageCircle className="w-5 h-5 text-[#0a0411]" aria-hidden="true" />
                <span>AGENDAR PELO WHATSAPP</span>
              </a>

              <a
                id="hero-cta-know-more"
                href="#sobre"
                aria-label="Conhecer mais sobre a Dra. Bruna Fuzer e especialidades"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-purple-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 text-center backdrop-blur-md"
              >
                <span>Conhecer Clínica</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            {/* Key trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full pt-4 border-t border-purple-900/30">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-white">CRO/RS 30766</span>
                  <span className="block text-[11px] text-gray-400">Bruna B. Fuzer</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-white">Humanizado</span>
                  <span className="block text-[11px] text-gray-400">Crianças & Adultos</span>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-white">Santa Maria - RS</span>
                  <span className="block text-[11px] text-gray-400">Centro da Cidade</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Asset */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Outer Glow Ring */}
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-purple-500/40 via-purple-800/30 to-white/10 shadow-2xl shadow-purple-950/80 box-neon-glow">
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#0d0618]">
                <img
                  id="hero-doctor-image"
                  src={CLINIC_IMAGES.doctorMain}
                  alt="Dra. Bruna Fuzer - Especialista em Ortodontia e Odontopediatria em Santa Maria"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  width="420"
                  height="525"
                />
                
                {/* Gradient bottom overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0411] via-transparent to-transparent opacity-80 pointer-events-none" />

                {/* Floating doctor credential chip */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/10 border border-white/20 text-white backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div>
                      <span className="block font-bold text-sm sm:text-base font-['Syne'] tracking-wide">
                        Dra. Bruna Bedinoto Fuzer
                      </span>
                      <span className="block text-xs text-purple-300 font-medium">
                        Cirurgiã-Dentista • CRO/RS 30766
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-purple-600/30 flex items-center justify-center text-purple-200 border border-purple-400/40">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-white/10 text-[11px] text-gray-300">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Consultório equipado e acolhedor em Santa Maria</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Floating Badge 1 */}
            <div
              className="hidden sm:flex absolute -top-4 -right-4 bg-[#0d0618]/90 p-3 rounded-2xl border border-white/10 items-center gap-3 shadow-xl backdrop-blur-xl"
              aria-hidden="true"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-[0_0_10px_rgba(147,51,234,0.4)]">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </div>
              <div className="text-left pr-2">
                <span className="block text-xs font-bold text-white">Nota 5.0 no Google</span>
                <span className="block text-[10px] text-gray-400">100% pacientes satisfeitos</span>
              </div>
            </div>

            {/* Side Floating Badge 2 */}
            <div
              className="hidden sm:flex absolute -bottom-4 -left-4 bg-[#0d0618]/90 p-3 rounded-2xl border border-white/10 items-center gap-3 shadow-xl backdrop-blur-xl"
              aria-hidden="true"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-left pr-2">
                <span className="block text-xs font-bold text-white">Segunda a Sábado</span>
                <span className="block text-[10px] text-gray-400">09:00 às 17:00</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
