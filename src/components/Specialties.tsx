import React, { useState } from 'react';
import { SPECIALTIES, CLINIC_DATA } from '../data/clinicData';
import { Sparkles, Check, ArrowRight, MessageCircle, Heart, Smile, Baby, ShieldAlert } from 'lucide-react';

export const Specialties: React.FC = () => {
  return (
    <section
      id="especialidades"
      aria-label="Especialidades e Tratamentos Odontológicos"
      className="relative py-20 md:py-28 bg-[#0a0411] overflow-hidden radial-purple-aura"
    >
      {/* Glow Orbs */}
      <div
        className="absolute top-1/3 left-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>Especialidades</span>
          </div>
          <h2
            id="especialidades-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-['Syne'] mb-4"
          >
            Nossas Especialidades
          </h2>
          <h3
            id="especialidades-subtitle"
            className="text-lg sm:text-xl font-medium text-purple-300 font-['Plus_Jakarta_Sans']"
          >
            Transformando Sorrisos com Expertise
          </h3>
        </div>

        {/* Two Featured Specialty Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {SPECIALTIES.map((item) => {
            const isOrto = item.category === 'ortodontia';
            return (
              <article
                key={item.id}
                id={`especialidade-card-${item.id}`}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl glass-card-hover flex flex-col justify-between relative overflow-hidden group shadow-xl"
              >
                {/* Top decorative accent */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-bl-full pointer-events-none"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-md group-hover:scale-105 transition-transform duration-300">
                      {isOrto ? (
                        <Smile className="w-6 h-6" aria-hidden="true" />
                      ) : (
                        <Baby className="w-6 h-6" aria-hidden="true" />
                      )}
                    </div>
                    <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-purple-900/40 text-purple-300 border border-purple-500/20">
                      {isOrto ? 'Adultos & Jovens' : 'Bebês & Crianças'}
                    </span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-bold text-white font-['Syne'] mb-4 group-hover:text-purple-300 transition-colors">
                    {item.category === 'ortodontia' ? 'Ortodontia' : 'Odontopediatria'}
                  </h4>

                  {/* Exact text from prompt specification */}
                  <p className="text-gray-200 text-base sm:text-lg leading-relaxed mb-6 font-medium">
                    {item.shortDescription}
                  </p>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {item.fullDescription}
                  </p>

                  <div className="space-y-3 mb-8 pt-4 border-t border-white/10">
                    <span className="block text-xs font-bold uppercase tracking-widest text-purple-400">
                      Diferenciais do Tratamento:
                    </span>
                    {item.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                        <div className="mt-1 w-4 h-4 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0 border border-purple-500/30">
                          <Check className="w-2.5 h-2.5" aria-hidden="true" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="text-xs text-gray-400">
                    <span className="font-semibold text-purple-300 block">Indicado para:</span>
                    <span>{item.idealFor}</span>
                  </div>

                  <a
                    id={`btn-agendar-${item.id}`}
                    href={`https://wa.me/5555991889429?text=Ol%C3%A1%20Dra.%20Bruna!%20Gostaria%20de%20saber%20mais%20e%20agendar%20uma%20consulta%20de%20${encodeURIComponent(item.category === 'ortodontia' ? 'Ortodontia' : 'Odontopediatria')}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agendar consulta de ${item.category === 'ortodontia' ? 'Ortodontia' : 'Odontopediatria'} via WhatsApp`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 border border-purple-400/30 shadow-[0_0_15px_rgba(147,51,234,0.4)] hover:scale-[1.02] active:scale-95 transition-all text-center whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Agendar {item.category === 'ortodontia' ? 'Ortodontia' : 'Odontopediatria'}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Consultation Helper Banner */}
        <div className="bg-purple-600/20 backdrop-blur-xl border border-purple-500/30 p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30 shrink-0">
              <Heart className="w-6 h-6 text-purple-300" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-bold text-white font-['Syne']">
                Dúvidas sobre qual tratamento é o mais indicado?
              </h4>
              <p className="text-purple-200 text-sm mt-0.5">
                Fale diretamente com nossa equipe e receba orientação personalizada sobre o seu caso.
              </p>
            </div>
          </div>

          <a
            id="btn-duvidas-especialidades"
            href={CLINIC_DATA.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tirar dúvidas pelo WhatsApp com a equipe da Dra. Bruna Fuzer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)] border border-purple-400/30 whitespace-nowrap transition-all hover:scale-[1.02] active:scale-95"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Conversar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
