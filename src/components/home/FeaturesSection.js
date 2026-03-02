import React from 'react';

const features = [
    {
        icon: '⚛️',
        title: 'React Components',
        description: 'Built with reusable, composable React components for maximum code maintainability and scalability.',
    },
    {
        icon: '🧭',
        title: 'React Router',
        description: 'Seamless client-side navigation with React Router, providing a smooth SPA experience.',
    },
    {
        icon: '🧪',
        title: 'Fully Tested',
        description: 'Every component is covered by React Testing Library tests ensuring reliability and quality.',
    },
    {
        icon: '🎨',
        title: 'Modern Design',
        description: 'Premium dark UI with glassmorphism, gradient animations, and polished interactions.',
    },
    {
        icon: '📱',
        title: 'Responsive',
        description: 'Fully responsive layout that works perfectly on all devices from mobile to desktop.',
    },
    {
        icon: '⚡',
        title: 'High Performance',
        description: 'Optimized rendering with efficient state management and lazy-loading strategies.',
    },
];

function FeatureCard({ icon, title, description }) {
    return (
        <div className="feature-card animate-fadeInUp" data-testid="feature-card">
            <div className="icon-box">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

function FeaturesSection() {
    return (
        <section data-testid="features-section" style={{ marginBottom: '5rem' }}>
            <div className="page-header">
                <h2 className="page-title">Why Choose ReactApp?</h2>
                <p className="page-subtitle">
                    A feature-rich platform built with modern tools and best practices.
                </p>
            </div>
            <div className="grid-3">
                {features.map((f, i) => (
                    <FeatureCard key={i} {...f} />
                ))}
            </div>
        </section>
    );
}

export default FeaturesSection;
