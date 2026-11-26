import { useEffect, useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { ContactLocation } from './components/ContactLocation';
import { Experiences } from './components/Experiences';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { GuestNotes } from './components/GuestNotes';
import { Hero } from './components/Hero';
import { InteractiveMenu } from './components/InteractiveMenu';
import { Navbar } from './components/Navbar';
import { Reservations } from './components/Reservations';
import { SignatureDishes } from './components/SignatureDishes';
import { DiningExperience, MenuCategory } from './data/restaurantData';

const SECTION_IDS = [
  'home',
  'our-story',
  'menu',
  'experiences',
  'gallery',
  'reservations',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Starters');
  const [reservationPrefill, setReservationPrefill] = useState<{
    guests?: string;
    note?: string;
  }>({});

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleInquireExperience = (experience: DiningExperience) => {
    setReservationPrefill({
      guests: experience.suggestedGuests,
      note: experience.prefillNote,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#191715]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#191715] focus:px-4 focus:py-2 focus:text-xs focus:text-[#FAF7F2]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <BrandStory />
        <SignatureDishes onSelectCategory={setSelectedCategory} />
        <InteractiveMenu
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <Experiences onInquireExperience={handleInquireExperience} />
        <Gallery />
        <GuestNotes />
        <Reservations
          prefillGuests={reservationPrefill.guests}
          prefillNote={reservationPrefill.note}
        />
        <ContactLocation />
      </main>

      <Footer />
    </div>
  );
}
