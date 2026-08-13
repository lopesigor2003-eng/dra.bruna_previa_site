import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/clinicData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="duvidas"
      aria-label="Perguntas Frequentes"
      className="relative py-20 md:py-24 bg-[#0a0411] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2
            id="faq-title"
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Syne'] mb-3"
          >
            Perguntas Frequentes
          </h2>
          <h3
            id="faq-subtitle"
            className="text-base sm:text-lg font-medium text-purple-300 font-['Plus_Jakarta_Sans']"
          >
            Respostas claras para os questionamentos mais comuns de nossos pacientes
          </h3>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx + 1}`}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 shadow-lg"
              >
                <button
                  type="button"
                  id={`faq-button-${idx + 1}`}
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx + 1}`}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 hover:bg-white/5 transition-colors"
                >
                  <span className="text-base sm:text-lg font-semibold text-white font-['Syne']">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-purple-600 text-white' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx + 1}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx + 1}`}
                    className="px-5 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-white/10 pt-4"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
