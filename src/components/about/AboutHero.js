import React from 'react';

function AboutHero() {
    return (
        <section className="about-hero animate-fadeInUp" data-testid="about-hero">
            <div>
                <div className="hero-badge" style={{ marginBottom: '1.5rem' }}>
                    <span>🌟</span> Our Story
                </div>
                <h1 className="page-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                    We Build the <span className="gradient-text">Future of Web</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                    ReactApp was founded in 2022 with a mission to make high-quality React development
                    accessible to every developer. We believe in clean architecture, thorough testing,
                    and pixel-perfect design.
                </p>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                    Our team of passionate engineers and designers collaborate to deliver a platform
                    that sets a new standard for modern web applications.
                </p>
            </div>
            <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem',
                textAlign: 'center',
                boxShadow: 'var(--shadow-md)',
            }}>
                <div style={{ fontSize: '5rem', marginBottom: '1rem' }} className="animate-float">⚛️</div>
                <div className="page-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    ReactApp Platform
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    Modern · Tested · Scalable
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <span className="tag">React 18</span>
                    <span className="tag">React Router 6</span>
                    <span className="tag">RTL Tests</span>
                    <span className="tag">Dark UI</span>
                </div>
            </div>
        </section>
    );
}

export default AboutHero;
