import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/Home';

describe('Home Page', () => {
    const renderHome = () =>
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

    test('renders home page container', () => {
        renderHome();
        expect(screen.getByTestId('home-page')).toBeInTheDocument();
    });

    test('renders HeroSection', () => {
        renderHome();
        expect(screen.getByTestId('hero-section')).toBeInTheDocument();
    });

    test('renders StatsSection', () => {
        renderHome();
        expect(screen.getByTestId('stats-section')).toBeInTheDocument();
    });

    test('renders FeaturesSection', () => {
        renderHome();
        expect(screen.getByTestId('features-section')).toBeInTheDocument();
    });

    test('renders TestimonialsSection', () => {
        renderHome();
        expect(screen.getByTestId('testimonials-section')).toBeInTheDocument();
    });

    test('renders PricingSection', () => {
        renderHome();
        expect(screen.getByTestId('pricing-section')).toBeInTheDocument();
    });

    test('renders Get Started CTA button', () => {
        renderHome();
        expect(screen.getByRole('link', { name: /get started free/i })).toBeInTheDocument();
    });

    test('renders at least 4 stat cards', () => {
        renderHome();
        const statCards = screen.getAllByTestId('stat-card');
        expect(statCards.length).toBeGreaterThanOrEqual(4);
    });

    test('renders at least 6 feature cards', () => {
        renderHome();
        const featureCards = screen.getAllByTestId('feature-card');
        expect(featureCards.length).toBeGreaterThanOrEqual(6);
    });

    test('renders at least 3 testimonial cards', () => {
        renderHome();
        const testimonialCards = screen.getAllByTestId('testimonial-card');
        expect(testimonialCards.length).toBeGreaterThanOrEqual(3);
    });

    test('renders pricing cards', () => {
        renderHome();
        const pricingCards = screen.getAllByTestId('pricing-card');
        expect(pricingCards.length).toBe(3);
    });
});
