import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { Instagram, Star, Award, ShieldCheck, Sparkles, CheckCircle2, HeartHandshake } from 'lucide-react';

export const DoctorProfile: React.FC = () => {
  return (
    <section
      id="equipe"
      aria-label="Conheça a Dra. Bruna Fuzer"
      className="relative py-20 md:py-28 bg-[#0d0618] border-t border-purple-900/30 overflow-hidden"
    >
      {/* Subtle Background Elements */}
      <div
        className="absolute top-1/4 -right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>Corpo Clínico & Liderança</span>
          </div>
          <h2
            id="equipe-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-['Syne'] mb-4"
          >
            Conheça a Dra. Bruna Fuzer
          </h2>
          <h3
            id="equipe-subtitle"
            className="text-lg sm:text-xl font-medium text-purple-300 font-['Plus_Jakarta_Sans']"
          >
            Sua Saúde Bucal em Mãos Confiáveis
          </h3>
        </div>

        {/* Doctor Spotlight Card */}
        <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            
            {/* Doctor Photo (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[320px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-purple-500/40 via-purple-800/30 to-white/10 shadow-2xl box-neon-glow">
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#0a0411] relative">
                  <img
                    id="equipe-doctor-photo"
                    src={CLINIC_IMAGES.doctorMain}
                    alt="Dra. Bruna Bedinoto Fuzer, Cirurgiã-Dentista em Santa Maria"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    width="320"
                    height="400"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0411] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-xs font-semibold text-purple-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Profissional Registrada no CRO/RS</span>
              </div>
            </div>

            {/* Doctor Details (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              <div className="mb-4">
                <span className="text-xs uppercase tracking-widest font-bold text-purple-400 block mb-1">
                  Cirurgiã-Dentista & Responsável Técnica
                </span>
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-['Syne']">
                  Dra. Bruna Bedinoto Fuzer
                </h4>
                <p className="text-sm font-semibold text-purple-400 mt-1">
                  {CLINIC_DATA.cro} • Santa Maria, RS
                </p>
              </div>

              {/* Exact content required by prompt */}
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 font-normal">
                Dra. Bruna Fuzer (Bruna Bedinoto Fuzer) é a força motriz por trás de nossa clínica. Com registro CRO/RS 30766, ela é reconhecida por sua expertise em Ortodontia e Odontopediatria e seu compromisso inabalável com o bem-estar dos pacientes. Sua dedicação é refletida nas mais de 15 avaliações positivas e 5 estrelas que atestam a qualidade de seu trabalho e atendimento.
              </p>

              {/* Highlights pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">5 Estrelas & +15 Avaliações</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                  <Award className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">Especialista em Ortodontia</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                  <HeartHandshake className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">Odontopediatria Acolhedora</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">Atendimento Humanizado</span>
                </div>
              </div>

              {/* Instagram CTA Button */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <a
                  id="btn-instagram-doctor"
                  href={CLINIC_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Dra. Bruna Fuzer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)] hover:scale-[1.02] active:scale-95 transition-all duration-200 border border-purple-400/30"
                >
                  <Instagram className="w-5 h-5 text-white" aria-hidden="true" />
                  <span>Siga no Instagram @brunafuzer</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
