import React from 'react';

const members = [
    { initials: 'AK', name: 'Arjun Kumar', role: 'Co-Founder & CEO', bio: 'React architect with 10+ years building scalable front-ends for Fortune 500 companies.' },
    { initials: 'SR', name: 'Sneha Reddy', role: 'Lead Designer', bio: 'UI/UX visionary specialising in dark-mode design systems and micro-animations.' },
    { initials: 'VP', name: 'Vikram Patel', role: 'Head of Engineering', bio: 'Full-stack engineer passionate about TypeScript, testing, and clean architecture.' },
    { initials: 'MB', name: 'Meera Bose', role: 'QA Lead', bio: 'RTL & Cypress expert who ensures every component ships with battle-tested coverage.' },
];

function TeamSection() {
    return (
        <section data-testid="team-section" style={{ marginBottom: '5rem' }}>
            <div className="page-header">
                <h2 className="page-title">Meet the Team</h2>
                <p className="page-subtitle">
                    Talented individuals passionate about React, design, and developer experience.
                </p>
            </div>
            <div className="team-grid">
                {members.map((m, i) => (
                    <div key={i} className="team-card animate-fadeInUp" data-testid="team-card">
                        <div className="team-avatar">{m.initials}</div>
                        <div className="team-name">{m.name}</div>
                        <div className="team-role">{m.role}</div>
                        <p className="team-bio">{m.bio}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TeamSection;
