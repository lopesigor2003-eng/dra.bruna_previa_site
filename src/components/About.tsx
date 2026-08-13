import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { Accessibility, Sparkles, CheckCircle2, Shield, Heart, Target, Compass, Award, UserCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section
      id="sobre"
      aria-label="Sobre a Dra. Bruna Fuzer e Clínica"
      className="relative py-20 md:py-28 bg-[#0d0618] border-t border-purple-900/30 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>Dedicação & Excelência</span>
          </div>
          <h2
            id="sobre-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-['Syne'] mb-4"
          >
            Sobre a Dra. Bruna Fuzer e Nossa Clínica
          </h2>
          <h3
            id="sobre-subtitle"
            className="text-lg sm:text-xl font-medium text-purple-300 font-['Plus_Jakarta_Sans']"
          >
            Experiência e Cuidado Humanizado
          </h3>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Bio Story Card (7 cols) */}
          <article
            id="sobre-bio-card"
            className="lg:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl flex flex-col justify-between shadow-xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-purple-400/40 p-0.5 shadow-lg shadow-purple-950/50 bg-[#0a0411]">
                  <img
                    src={CLINIC_IMAGES.logo}
                    alt="Emblema Dra. Bruna Fuzer"
                    className="w-full h-full object-cover rounded-[14px]"
                    width="56"
                    height="56"
                  />
                </div>
                <div>
                  <span className="block text-xl font-bold text-white font-['Syne']">
                    {CLINIC_DATA.fullName}
                  </span>
                  <span className="block text-sm font-semibold text-purple-400">
                    Cirurgiã-Dentista • {CLINIC_DATA.cro}
                  </span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none text-gray-300 text-base sm:text-lg leading-relaxed space-y-4">
                <p>
                  A <strong>Dra. Bruna Fuzer (Bruna Bedinoto Fuzer)</strong>, <strong>CRO/RS 30766</strong>, é uma cirurgiã-dentista dedicada em Santa Maria, RS. Com uma paixão por transformar sorrisos, ela se especializou em <strong>Ortodontia</strong> e <strong>Odontopediatria</strong>, proporcionando um atendimento de excelência e humanizado para pacientes de todas as idades, desde crianças até adultos.
                </p>
                <p className="text-gray-400 text-sm sm:text-base">
                  Cada plano de tratamento é elaborado com minúcia, respeitando a individualidade biológica e estética de cada paciente. Seu consultório combina rigor científico, tecnologia moderna e uma atmosfera acolhedora pensada para eliminar qualquer ansiedade.
                </p>
              </div>
            </div>

            {/* Quick credentials grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/10">
              <div className="p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                <span className="block text-xs text-purple-300 font-medium">Registro</span>
                <span className="block text-sm font-bold text-white">CRO/RS 30766</span>
              </div>
              <div className="p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                <span className="block text-xs text-purple-300 font-medium">Localização</span>
                <span className="block text-sm font-bold text-white">Santa Maria, RS</span>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-purple-900/20 border border-purple-500/10">
                <span className="block text-xs text-purple-300 font-medium">Foco Clínico</span>
                <span className="block text-sm font-bold text-white">Orto & Odontopediatria</span>
              </div>
            </div>
          </article>

          {/* Mission & Values Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Mission Box */}
            <article
              id="sobre-missao-card"
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-7 rounded-3xl shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-bold text-white font-['Syne']">Nossa Missão</h4>
              </div>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                "{CLINIC_DATA.mission}"
              </p>
            </article>

            {/* Values Box */}
            <article
              id="sobre-valores-card"
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-7 rounded-3xl shadow-lg flex-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300">
                  <Shield className="w-5 h-5" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-bold text-white font-['Syne']">Nossos Valores</h4>
              </div>
              <p className="text-xs text-purple-400 mb-3 font-bold uppercase tracking-widest">
                Ética, Excelência, Humanização, Inovação e Respeito.
              </p>
              <ul className="space-y-2.5">
                {CLINIC_DATA.values.map((val, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </article>

          </div>

        </div>

        {/* Structure & Accessibility Section */}
        <div className="mt-12">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl shadow-xl">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
                <Accessibility className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Conforto e Inclusão</span>
              </div>
              <h3
                id="sobre-estrutura-title"
                className="text-2xl sm:text-3xl font-bold text-white font-['Syne']"
              >
                Nossa Estrutura
              </h3>
              <p className="text-gray-400 text-sm sm:text-base mt-2">
                Um espaço planejado em cada detalhe para acolher com segurança e dignidade.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Accessibility Card */}
              <article
                id="sobre-acessibilidade-item"
                className="p-6 rounded-2xl bg-purple-900/20 border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center">
                    <Accessibility className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-base font-bold text-white font-['Syne']">
                    Acessibilidade Completa
                  </h4>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong>Acessibilidade:</strong> Banheiro e Entrada com acessibilidade para pessoas em cadeira de rodas, garantindo conforto e autonomia para todos.
                </p>
              </article>

              {/* Amenities Card */}
              <article
                id="sobre-comodidades-item"
                className="p-6 rounded-2xl bg-purple-900/20 border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-base font-bold text-white font-['Syne']">
                    Comodidades & Conforto
                  </h4>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong>Comodidades:</strong> Banheiro moderno e confortável, ambiente climatizado, recepção acolhedora e esterilização com rigorosos protocolos de biossegurança.
                </p>
              </article>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
