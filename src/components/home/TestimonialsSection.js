import React from 'react';

const testimonials = [
    {
        stars: '★★★★★',
        text: 'ReactApp completely transformed how our team builds UIs. The component structure is clean and the RTL tests gave us confidence to ship fast.',
        name: 'Aarav Sharma',
        role: 'Frontend Lead @ TechIndia',
        initials: 'AS',
    },
    {
        stars: '★★★★★',
        text: 'The routing setup with React Router is flawless. I love how each page has dedicated reusable components — makes maintenance a breeze.',
        name: 'Priya Nair',
        role: 'Full Stack Dev @ CodeBase',
        initials: 'PN',
    },
    {
        stars: '★★★★★',
        text: "Outstanding design and rock-solid testing coverage. This is a blueprint I'll use for every React project going forward.",
        name: 'Rohan Mehta',
        role: 'CTO @ StartupHub',
        initials: 'RM',
    },
];

function TestimonialCard({ stars, text, name, role, initials }) {
    return (
        <div className="testimonial-card animate-fadeInUp" data-testid="testimonial-card">
            <div className="testimonial-stars">{stars}</div>
            <p className="testimonial-text">"{text}"</p>
            <div className="testimonial-author">
                <div className="avatar">{initials}</div>
                <div>
                    <div className="testimonial-name">{name}</div>
                    <div className="testimonial-role">{role}</div>
                </div>
            </div>
        </div>
    );
}

function TestimonialsSection() {
    return (
        <section data-testid="testimonials-section" style={{ marginBottom: '5rem' }}>
            <div className="page-header">
                <h2 className="page-title">What Developers Say</h2>
                <p className="page-subtitle">
                    Real feedback from engineers who use ReactApp every day.
                </p>
            </div>
            <div className="grid-3">
                {testimonials.map((t, i) => (
                    <TestimonialCard key={i} {...t} />
                ))}
            </div>
        </section>
    );
}

export default TestimonialsSection;
