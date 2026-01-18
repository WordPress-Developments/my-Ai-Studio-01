
import React, { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import BentoFeatures from './components/BentoFeatures';
import TransparencySection from './components/TransparencySection';
import ProcessSection from './components/ProcessSection';
import EvidenceLog from './components/EvidenceLog';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const mainRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      lerp: 0.1,
      smooth: true,
      direction: 'vertical',
    });

    let currentSkew = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      
      // Liquid Scroll Skew
      const skewTarget = lenis.velocity * 0.1; 
      currentSkew += (skewTarget - currentSkew) * 0.1;
      const clampedSkew = Math.max(Math.min(currentSkew, 5), -5);
      
      document.querySelectorAll('.skew-target').forEach((el: any) => {
        el.style.transform = `skewY(${clampedSkew}deg)`;
      });

      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Spotlight cursor tracking
    const handleMouseMove = (e: MouseEvent) => {
      document.querySelectorAll('.spotlight-card').forEach((card: any) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar onApplyClick={openModal} />
      <main ref={mainRef}>
        <Hero onWorkWithMeClick={openModal} />
        <Marquee />
        <BentoFeatures />
        <TransparencySection />
        <ProcessSection />
        <EvidenceLog />
        <Pricing onApplyClick={openModal} />
        <Footer />
      </main>
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;
