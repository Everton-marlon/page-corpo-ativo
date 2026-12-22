import BookingModal from '@/components/sections/BookingModal';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import HydroSection from '@/components/sections/HydroSection';
import StructureSection from '@/components/sections/StructureSection';
import SwimmingSection from '@/components/sections/SwimmingSection';
import { SiteInteractions } from '@/components/client/SiteInteractions';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SwimmingSection />
        <HydroSection />
        <StructureSection />
        <ContactSection />
      </main>
      <Footer />
      <BookingModal />
      <SiteInteractions />
    </>
  );
}
