import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import StatsSection from '../components/home/StatsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import PricingSection from '../components/home/PricingSection';

function Home() {
    return (
        <div className="page-container" data-testid="home-page">
            <HeroSection />
            <StatsSection />
            <FeaturesSection />
            <TestimonialsSection />
            <PricingSection />
        </div>
    );
}

export default Home;
