import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from '../pages/About';

const renderAbout = () =>
    render(
        <MemoryRouter>
            <About />
        </MemoryRouter>
    );

describe('About Page', () => {
    test('renders about page container', () => {
        renderAbout();
        expect(screen.getByTestId('about-page')).toBeInTheDocument();
    });

    test('renders AboutHero section', () => {
        renderAbout();
        expect(screen.getByTestId('about-hero')).toBeInTheDocument();
    });

    test('renders TeamSection', () => {
        renderAbout();
        expect(screen.getByTestId('team-section')).toBeInTheDocument();
    });

    test('renders SkillsSection', () => {
        renderAbout();
        expect(screen.getByTestId('skills-section')).toBeInTheDocument();
    });

    test('renders MilestonesSection', () => {
        renderAbout();
        expect(screen.getByTestId('milestones-section')).toBeInTheDocument();
    });

    test('renders 4 team cards', () => {
        renderAbout();
        const teamCards = screen.getAllByTestId('team-card');
        expect(teamCards.length).toBe(4);
    });

    test('renders skill bars', () => {
        renderAbout();
        const skillBars = screen.getAllByTestId('skill-bar');
        expect(skillBars.length).toBeGreaterThanOrEqual(6);
    });

    test('renders milestone items', () => {
        renderAbout();
        const milestones = screen.getAllByTestId('milestone-item');
        expect(milestones.length).toBeGreaterThanOrEqual(5);
    });

    test('renders stats section on about page', () => {
        renderAbout();
        expect(screen.getByTestId('stats-section')).toBeInTheDocument();
    });

    test('renders "Meet the Team" heading', () => {
        renderAbout();
        expect(screen.getByText(/meet the team/i)).toBeInTheDocument();
    });

    test('renders "Our Journey" section heading', () => {
        renderAbout();
        expect(screen.getByText(/our journey/i)).toBeInTheDocument();
    });

    test('renders "Our Expertise" section heading', () => {
        renderAbout();
        expect(screen.getByText(/our expertise/i)).toBeInTheDocument();
    });
});
