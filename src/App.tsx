import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BrandStory } from './components/BrandStory';
import { ContactLocation } from './components/ContactLocation';
import { EditorialMarquee } from './components/EditorialMarquee';
import { Experiences } from './components/Experiences';
import { FoodScrollRow } from './components/FoodScrollRow';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F3EC] text-[#332E2B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#344B3C] focus:px-4 focus:py-2 focus:text-xs focus:text-[#F8F3EC]"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero />
          <EditorialMarquee />
          <BrandStory />
          <FoodScrollRow />
          <SignatureDishes onSelectCategory={setSelectedCategory} />
          <InteractiveMenu
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <Experiences onInquireExperience={handleInquireExperience} />
          <Gallery />
          <Reservations
            prefillGuests={reservationPrefill.guests}
            prefillNote={reservationPrefill.note}
          />
          <ContactLocation />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
