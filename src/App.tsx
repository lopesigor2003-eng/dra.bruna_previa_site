/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Specialties } from './components/Specialties';
import { DoctorProfile } from './components/DoctorProfile';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  const handleOpenLegalModal = (type: 'privacy' | 'terms') => {
    setLegalModalType(type);
  };

  const handleCloseLegalModal = () => {
    setLegalModalType(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0411] text-neutral-100 flex flex-col selection:bg-purple-600 selection:text-white font-sans antialiased">
      {/* Semantic Header */}
      <Header />

      {/* Semantic Main with strictly structured sections */}
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Specialties />
        <DoctorProfile />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      {/* Semantic Footer */}
      <Footer onOpenLegalModal={handleOpenLegalModal} />

      {/* Floating Elements & Modals */}
      <FloatingWhatsApp />
      <LegalModal
        isOpen={legalModalType !== null}
        type={legalModalType}
        onClose={handleCloseLegalModal}
      />
    </div>
  );
}
