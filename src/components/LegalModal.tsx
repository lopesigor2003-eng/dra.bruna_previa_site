import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0d0618] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Modal Content */}
        {type === 'privacy' ? (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 id="legal-modal-title" className="text-xl sm:text-2xl font-bold text-white font-['Syne']">
                Política de Privacidade
              </h3>
            </div>
            
            <div className="text-gray-300 text-sm leading-relaxed space-y-4 font-normal">
              <p>
                A <strong className="text-white">Clínica Odontológica Dra. Bruna Fuzer (CRO/RS 30766)</strong> preza pela segurança, sigilo e privacidade dos dados de todos os seus pacientes e visitantes, em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e o Código de Ética Odontológica.
              </p>
              <h4 className="text-base font-bold text-white mt-4 font-['Syne']">1. Coleta de Informações</h4>
              <p>
                Os dados fornecidos voluntariamente através de formulários de contato ou canais diretos de WhatsApp (como nome, telefone e preferências de atendimento) são utilizados única e exclusivamente para a finalidade de agendamento de consultas, esclarecimento de dúvidas e prestação de serviços odontológicos.
              </p>
              <h4 className="text-base font-bold text-white mt-4 font-['Syne']">2. Sigilo Médico-Odontológico</h4>
              <p>
                Todas as informações clínicas, anamneses, exames de imagem e registros de tratamentos são protegidos por rigoroso sigilo profissional. Nunca compartilhamos dados pessoais ou médicos com terceiros sem seu consentimento expresso.
              </p>
              <h4 className="text-base font-bold text-white mt-4 font-['Syne']">3. Seus Direitos</h4>
              <p>
                Você tem o direito de solicitar a confirmação, retificação ou exclusão de seus dados cadastrais a qualquer momento através de nossos canais oficiais de atendimento.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 id="legal-modal-title" className="text-xl sm:text-2xl font-bold text-white font-['Syne']">
                Termos de Uso
              </h3>
            </div>
            
            <div className="text-gray-300 text-sm leading-relaxed space-y-4 font-normal">
              <p>
                Bem-vindo ao site institucional da <strong className="text-white">Dra. Bruna Fuzer - Odontologia Premium</strong>. Ao navegar por esta página, você concorda com os termos e condições descritos a seguir:
              </p>
              <h4 className="text-base font-bold text-white mt-4 font-['Syne']">1. Finalidade Informativa</h4>
              <p>
                O conteúdo desta página tem caráter estritamente informativo e educativo sobre saúde bucal, especialidades de Ortodontia e Odontopediatria, e apresentação da estrutura do consultório. As informações aqui contidas não substituem a avaliação clínica presencial com a cirurgiã-dentista.
              </p>
              <h4 className="text-base font-bold text-white mt-4 font-['Syne']">2. Agendamentos</h4>
              <p>
                As solicitações de consulta enviadas via formulário ou WhatsApp estão sujeitas à confirmação de disponibilidade da agenda da clínica.
              </p>
              <h4 className="text-base font-bold text-white mt-4 font-['Syne']">3. Propriedade Intelectual</h4>
              <p>
                Todo o material, logotipos, textos e fotografias presentes neste site pertencem à Dra. Bruna Bedinoto Fuzer (CRO/RS 30766), sendo vedada a reprodução sem autorização prévia.
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal de termos legais"
            className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-colors shadow-sm"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
};
