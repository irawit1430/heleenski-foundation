import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import {
    HeroSection,
    PartnersSection,
    AboutSection,
    CausesSection,
    VolunteerSection,
    WhyUsSection,
    ImpactSection,
    StoriesSection,
    DonationFormSection,
    TestimonialSection,
    GallerySection,
    NewsletterSection
} from './components/Sections';

const LandingPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen relative">
            {/* Atmospheric Motion: Grain/Noise Overlay */}
            <div className="fixed inset-0 pointer-events-none z-[60] opacity-[0.03] mix-blend-overlay">
                <svg className="w-full h-full">
                    <filter id="noiseFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.6" stitchTiles="stitch" numOctaves="3" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilter)" className="animate-noise" />
                </svg>
            </div>

            <Header />
            <main className="flex-grow">
                <HeroSection />

                {/* 
                  The "Content Card"
                  This wrapper slides over the sticky HeroSection. 
                  It has a high z-index, a solid background, top rounded corners, and a shadow.
                */}
                <div className="relative z-10 bg-surface-light dark:bg-background-dark rounded-t-[2rem] md:rounded-t-[3rem] shadow-[0_-20px_60px_rgba(0,0,0,0.2)] dark:shadow-[0_-20px_60px_rgba(255,255,255,0.05)] mt-[-2px]">
                    <PartnersSection />
                    <AboutSection />
                    <CausesSection />
                    <VolunteerSection />
                    <WhyUsSection />
                    <ImpactSection />
                    <StoriesSection />
                    <DonationFormSection />
                    <TestimonialSection />
                    <GallerySection />
                    <NewsletterSection />
                    <Footer />
                </div>
            </main>
        </div>
    );
};

import { DonationPage } from './components/DonationPage';
import { InitiativesPage } from './components/InitiativesPage';

const App: React.FC = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/donate" element={<DonationPage />} />
                <Route path="/initiatives" element={<InitiativesPage />} />
            </Routes>
        </HashRouter>
    );
};

export default App;