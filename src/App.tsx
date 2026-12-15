import { useCallback, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { FaqSection } from './components/FaqSection';
import { FloatingHeader } from './components/FloatingHeader';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { PromosSection } from './components/PromosSection';
import { ZonesSection } from './components/ZonesSection';

interface BookingModalState {
  isOpen: boolean;
  zone?: string;
  time?: string;
}

export default function App() {
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
  });

  const handleOpenBooking = useCallback((zone?: string, time?: string) => {
    setBookingModal({
      isOpen: true,
      zone,
      time,
    });
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingModal((prev) => ({
      ...prev,
      isOpen: false,
    }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <FloatingHeader onOpenBooking={handleOpenBooking} />

      <main id="top" className="flex-1">
        <HeroSection onOpenBooking={handleOpenBooking} />
        <MenuSection />
        <ZonesSection onOpenBooking={handleOpenBooking} />
        <PromosSection onOpenBooking={handleOpenBooking} />
        <FaqSection />
        <LocationSection />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <BookingModal
        isOpen={bookingModal.isOpen}
        initialZone={bookingModal.zone}
        initialTime={bookingModal.time}
        onClose={handleCloseBooking}
      />
    </div>
  );
}
