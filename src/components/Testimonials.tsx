import React from 'react';
import { TESTIMONIALS } from '../data/clinicData';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section
      id="depoimentos"
      aria-label="Depoimentos de Pacientes da Dra. Bruna Fuzer"
      className="relative py-20 md:py-28 bg-[#0a0411] overflow-hidden radial-purple-aura"
    >
      {/* Glow Orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>Avaliações Reais de Pacientes</span>
          </div>
          <h2
            id="depoimentos-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-['Syne'] mb-4"
          >
            O Que Nossos Pacientes Dizem
          </h2>
          <h3
            id="depoimentos-subtitle"
            className="text-lg sm:text-xl font-medium text-purple-300 font-['Plus_Jakarta_Sans']"
          >
            Histórias de Sorrisos Transformados
          </h3>
        </div>

        {/* Testimonials Grid (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {TESTIMONIALS.map((testimonial, idx) => (
            <article
              key={testimonial.id}
              id={`depoimento-card-${idx + 1}`}
              className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 glass-card-hover flex flex-col justify-between shadow-xl relative group"
            >
              {/* Decorative Quote Icon */}
              <div
                className="absolute top-6 right-6 text-purple-500/20 group-hover:text-purple-400/40 transition-colors pointer-events-none"
                aria-hidden="true"
              >
                <Quote className="w-10 h-10" />
              </div>

              <div>
                {/* 5-Star Rating */}
                <div
                  className="flex items-center gap-1 mb-6 text-yellow-400"
                  aria-label="Avaliação 5 de 5 estrelas"
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400" aria-hidden="true" />
                  ))}
                  <span className="sr-only">Avaliação 5 de 5 estrelas</span>
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-gray-200 text-base sm:text-[1.05rem] leading-relaxed italic mb-8 font-['Cormorant_Garamond'] text-lg sm:text-xl">
                  "{testimonial.text}"
                </blockquote>
              </div>

              {/* Patient Identity */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full p-0.5 border border-purple-500/50 shadow-sm shrink-0">
                  <img
                    id={`depoimento-avatar-${idx + 1}`}
                    src={testimonial.photoUrl}
                    alt={`Foto de ${testimonial.name}, paciente da Dra. Bruna Fuzer`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full bg-[#0a0411]"
                    width="48"
                    height="48"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0a0411] flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" aria-hidden="true" />
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-white text-base font-['Syne']">
                    {testimonial.name}
                  </h4>
                  <span className="text-xs text-purple-400 font-medium">
                    {testimonial.tag || 'Paciente Verificada'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Google Reviews Trust Banner */}
        <div className="bg-white/5 backdrop-blur-xl max-w-2xl mx-auto p-6 rounded-2xl border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-yellow-400 border border-purple-500/30 shrink-0">
              <Star className="w-5 h-5 fill-yellow-400" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-sm font-bold text-white">Avaliado com 5.0 estrelas no Google</span>
              <span className="block text-xs text-gray-400">Com base em todas as avaliações públicas e verificadas</span>
            </div>
          </div>

          <a
            id="btn-ver-mais-avaliacoes"
            href="https://www.google.com/maps/place/Dra+Bruna+Fuzer/@-29.6851643,-53.8133313,17z/data=!3m1!4b1!4m6!3m5!1s0x9503cb253e0f5afb:0x83cd04fb685f025b!8m2!3d-29.6851643!4d-53.8133313!16s%2Fg%2F11ywc7jj93?entry=ttu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver todas as avaliações no Google Maps"
            className="text-xs font-bold text-purple-300 hover:text-white px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-400/30 transition-all whitespace-nowrap"
          >
            Ver no Google Maps →
          </a>
        </div>

      </div>
    </section>
  );
};
