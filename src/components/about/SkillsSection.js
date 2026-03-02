import React from 'react';

const skills = [
    { name: 'React & JSX', level: 98 },
    { name: 'React Router', level: 95 },
    { name: 'RTL Testing', level: 92 },
    { name: 'UI/UX Design', level: 90 },
    { name: 'Performance Optimization', level: 87 },
    { name: 'Accessibility (a11y)', level: 85 },
];

function SkillBar({ name, level }) {
    return (
        <div className="skill-item" data-testid="skill-bar">
            <div className="skill-info">
                <span>{name}</span>
                <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{level}%</span>
            </div>
            <div className="progress">
                <div
                    className="progress-bar"
                    style={{ width: `${level}%` }}
                    role="progressbar"
                    aria-valuenow={level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                />
            </div>
        </div>
    );
}

function SkillsSection() {
    return (
        <section data-testid="skills-section" style={{ marginBottom: '5rem' }}>
            <div className="page-header">
                <h2 className="page-title">Our Expertise</h2>
                <p className="page-subtitle">
                    A snapshot of the technologies and skills our team has mastered.
                </p>
            </div>
            <div style={{
                maxWidth: '700px',
                margin: '0 auto',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem',
            }}>
                {skills.map((s, i) => (
                    <SkillBar key={i} {...s} />
                ))}
            </div>
        </section>
    );
}

export default SkillsSection;
