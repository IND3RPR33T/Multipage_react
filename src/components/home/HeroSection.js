import React from 'react';
import { Link } from 'react-router-dom';

function HeroSection() {
    return (
        <section className="hero animate-fadeInUp" data-testid="hero-section">
            <div className="hero-badge">
                <span>🚀</span> Welcome to ReactApp
            </div>
            <h1>
                Build Amazing <br />
                <span className="gradient-text">Web Experiences</span>
            </h1>
            <p>
                A modern, full-featured web application built with React & React Router.
                Explore our pages and components — designed to impress.
            </p>
            <div className="hero-actions">
                <Link to="/register" className="btn btn-primary btn-lg">
                    Get Started Free →
                </Link>
                <Link to="/about" className="btn btn-secondary btn-lg">
                    Learn More
                </Link>
            </div>
        </section>
    );
}

export default HeroSection;
