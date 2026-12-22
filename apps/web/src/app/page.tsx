import BookingModal from '@/components/sections/BookingModal';
import ContactSection from '@/components/sections/ContactSection';
import EnrollmentModal from '@/components/sections/EnrollmentModal';
import Footer from '@/components/sections/Footer';
import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import HydroSection from '@/components/sections/HydroSection';
import LoginModal from '@/components/sections/LoginModal';
import PurposeSection from '@/components/sections/PurposeSection';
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
        <PurposeSection />
        <StructureSection />
        <ContactSection />
      </main>
      <Footer />
      <BookingModal />
      <EnrollmentModal />
      <LoginModal />
      <SiteInteractions />
    </>
  );
}
