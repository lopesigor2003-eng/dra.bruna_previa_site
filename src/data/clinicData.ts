import { ClinicInfo, Testimonial, SpecialtyItem } from '../types';

export const CLINIC_DATA: ClinicInfo = {
  name: 'Clínica Odontológica Dra. Bruna Fuzer',
  doctorName: 'Dra. Bruna Fuzer',
  fullName: 'Bruna Bedinoto Fuzer',
  cro: 'CRO/RS 30766',
  rating: 5.0,
  reviewsCount: 15,
  phoneDisplay: '+55 (55) 99188-9429',
  phoneWhatsapp: '5555991889429',
  whatsappUrl: 'https://wa.me/5555991889429?text=Ol%C3%A1,%20gostaria%20de%20agendar%20uma%20consulta%20com%20a%20Dra.%20Bruna%20Fuzer.',
  instagramUrl: 'https://www.instagram.com/brunafuzer/',
  instagramHandle: '@brunafuzer',
  address: {
    street: 'R. Duque de Caxias',
    number: '816',
    neighborhood: 'Centro',
    city: 'Santa Maria',
    state: 'RS',
    zipCode: '97010-200',
    fullAddress: 'R. Duque de Caxias, 816 - Centro, Santa Maria - RS, 97010-200',
  },
  workingHours: {
    days: 'Segunda a Sábado',
    hours: '09:00 - 17:00',
  },
  googleMapsUrl: 'https://www.google.com/maps/place/Dra+Bruna+Fuzer/@-29.6851643,-53.8133313,17z/data=!3m1!4b1!4m6!3m5!1s0x9503cb253e0f5afb:0x83cd04fb685f025b!8m2!3d-29.6851643!4d-53.8133313!16s%2Fg%2F11ywc7jj93?entry=ttu',
  googleMapsEmbedSrc: 'https://maps.google.com/maps?q=R.+Duque+de+Caxias,+816+-+Centro,+Santa+Maria+-+RS,+97010-200&t=&z=16&ie=UTF8&iwloc=&output=embed',
  paymentMethods: [
    'Cartão de Crédito (diversas bandeiras)',
    'Cartão de Débito',
    'Pagamentos por dispositivo móvel via NFC (aproximação)',
    'Pix com confirmação instantânea',
  ],
  mission: 'Nossa missão é oferecer o mais alto padrão de cuidado odontológico, promovendo a saúde bucal e a autoestima de nossos pacientes através de tratamentos personalizados, tecnologia avançada e um ambiente acolhedor e seguro.',
  values: [
    'Ética e Transparência',
    'Excelência Clínica e Técnica',
    'Humanização no Atendimento',
    'Inovação e Atualização Contínua',
    'Respeito e Empatia com Cada Paciente',
  ],
};

export const CLINIC_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/a-/ALV-UjXM9qlMu3eSf_Sd6tJSU5Z66TBVxnWKJdJaQOo7aLyJy9fDA9M=s360-c',
  logoThumbnail: 'https://lh3.googleusercontent.com/a-/ALV-UjXM9qlMu3eSf_Sd6tJSU5Z66TBVxnWKJdJaQOo7aLyJy9fDA9M=w72-h72-p-rp-mo-br100',
  doctorMain: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQazoENa7laDyEj7tPeM3yuyhRXCum0dVNiboX1JHNqqQ&s',
  clinicLocation: 'https://lh3.googleusercontent.com/gps-cs/AH1DqX8iDW6XR342H8n95n11i5CAHzD92Y_BDnZ123D3h1FdCtuh_S0Kyxm8T_KazOkHW9UCTJ2O1vgBg2_F_dz7_FujvbndX4mzNL6WiBh7CWBq75Fx6MXrDQBeVwhijzcc2675aAT6lYd8gAp1=w600-h988-p-k-no',
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Julia Rabelo Dutra',
    photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjUJpoBe8tHf5wb-z5FgoX9cIZfFLyzWUYgnthUld7R7wXksnhmH7w=w36-h36-p-rp-mo-br100',
    rating: 5,
    text: 'Profissional maravilhosa! Fui muito bem atendida. A Dra Bruna me explicou tudo com muita dedicação e paciência. Recomendo!!',
    tag: 'Atendimento Humanizado',
  },
  {
    id: 'test-2',
    name: 'Fernanda Bedinoto Fuzer',
    photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVbC6i67Vh5NHd0PLVLhcWbCIBHSl_qY896vb793sIEe3eHbD-tYQ=w36-h36-p-rp-mo-br100',
    rating: 5,
    text: 'Excelente profissional! Atendimento impecável desde a recepção até o fim da consulta. A doutora é muito atenciosa, explica todos os procedimentos com clareza e passa muita segurança. Recomendo de olhos fechados!',
    tag: 'Ortodontia de Alta Precisão',
  },
  {
    id: 'test-3',
    name: 'mirian charao',
    photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVzxbY7OT1kNtqYNFdn5dN1HHyEQsdKTdh9wKZbuSzBHCL4D3EDfA=w36-h36-p-rp-mo-br100',
    rating: 5,
    text: 'Ótima profissional, super atenciosa, excelente atendimento, acolhedora com as crianças, explicando os tratamentos de forma que o paciente se sinta seguro. Super indico!!!!',
    tag: 'Odontopediatria Acolhedora',
  },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'ortodontia',
    category: 'ortodontia',
    title: 'Ortodontia Moderna & Estética',
    shortDescription: 'Aparelhos dentários para todas as idades. Soluções personalizadas para alinhar seu sorriso, melhorar a função mastigatória e a estética facial, utilizando as técnicas mais modernas.',
    fullDescription: 'Diagnóstico preciso e planejamento ortodôntico personalizado para crianças, jovens e adultos. Corrija o alinhamento dos dentes, a oclusão dental e renove a harmonia do seu rosto com discrição, eficiência e conforto.',
    features: [
      'Aparelhos Autoligados e Convencionais',
      'Alinhadores Estéticos Invisíveis',
      'Correção de Mordida e Alinhamento Facial',
      'Ortodontia Preventiva e Interceptativa',
      'Acompanhamento e Contenção com Tecnologia Digital',
    ],
    idealFor: 'Pacientes de 7 a 65+ anos que buscam corrigir o sorriso, dores na mastigação ou dentes desalinhados.',
    iconName: 'Smile',
  },
  {
    id: 'odontopediatria',
    category: 'odontopediatria',
    title: 'Odontopediatria Humanizada & Lúdica',
    shortDescription: 'Atendimento infantil humanizado e preventivo. Cuidamos dos pequenos com carinho e técnicas lúdicas, garantindo uma experiência positiva no consultório e promovendo hábitos saudáveis desde cedo.',
    fullDescription: 'Um espaço carinhoso e preparado para receber bebês, crianças e adolescentes sem medo de dentista. Abordagem psicológica suave, manejo de comportamento com técnicas lúdicas e prevenção de cáries e más oclusões precoces.',
    features: [
      'Condicionamento Infantil sem Trauma e sem Medo',
      'Acompanhamento do Crescimento dos Primeiros Dentinhos',
      'Aplicação de Flúor e Selantes Preventivos',
      'Tratamento Restaurador e Profilaxia Especializada',
      'Orientação Lúdica de Higiene Bucal para a Família',
    ],
    idealFor: 'Bebês, crianças e pré-adolescentes desde o primeiro ano de vida até o nascimento da dentição permanente.',
    iconName: 'Baby',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Com qual idade devo levar meu filho ao dentista pela primeira vez?',
    answer: 'O recomendado pela Associação Brasileira de Odontopediatria é que a primeira consulta ocorra logo após o nascimento do primeiro dente ou antes do primeiro ano de vida. Assim estabelecemos um vínculo positivo, prevenimos problemas e orientamos os pais desde cedo.',
  },
  {
    question: 'Adultos podem colocar aparelho ortodôntico?',
    answer: 'Com certeza! A movimentação ortodôntica é plenamente viável em qualquer idade adulta, desde que os tecidos periodontais (osso e gengiva) estejam saudáveis. Hoje temos opções muito discretas e confortáveis para o seu dia a dia profissional.',
  },
  {
    question: 'Como funciona o agendamento de consultas na clínica?',
    answer: 'Trabalhamos com agendamento prévio para garantir pontualidade, atendimento individualizado e todo o tempo necessário para você e sua família. Basta clicar no botão de WhatsApp ou preencher o formulário na página para escolher o melhor horário.',
  },
  {
    question: 'A clínica possui acessibilidade para cadeirantes e pessoas com mobilidade reduzida?',
    answer: 'Sim! Nossa clínica conta com banheiro moderno adaptado e entrada com acessibilidade completa para cadeira de rodas, garantindo conforto, dignidade e segurança a todos os nossos pacientes.',
  },
  {
    question: 'Quais formas de pagamento são aceitas?',
    answer: 'Aceitamos cartões de crédito (com possibilidade de parcelamento), cartões de débito, Pix e pagamentos por aproximação (NFC) via celular ou smartwatch.',
  },
];
