import React from 'react';

const stats = [
    { number: '50K+', label: 'Active Users' },
    { number: '200+', label: 'Components' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.9★', label: 'User Rating' },
];

function StatsSection() {
    return (
        <section data-testid="stats-section" style={{ marginBottom: '5rem' }}>
            <div className="grid-4">
                {stats.map((stat, idx) => (
                    <div className="stat-card animate-fadeInUp" key={idx} data-testid="stat-card">
                        <div className="stat-number">{stat.number}</div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default StatsSection;
