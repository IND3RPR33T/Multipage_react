import React from 'react';
import AboutHero from '../components/about/AboutHero';
import TeamSection from '../components/about/TeamSection';
import SkillsSection from '../components/about/SkillsSection';
import MilestonesSection from '../components/about/MilestonesSection';
import StatsSection from '../components/home/StatsSection';

function About() {
    return (
        <div className="page-container" data-testid="about-page">
            <AboutHero />
            <StatsSection />
            <TeamSection />
            <SkillsSection />
            <MilestonesSection />
        </div>
    );
}

export default About;
