import React from 'react';

const milestones = [
    { date: 'Jan 2022', title: 'Company Founded', desc: 'ReactApp was born in a Bengaluru apartment with a bold vision and 2 laptops.' },
    { date: 'Jun 2022', title: 'First 1,000 Users', desc: 'Word spread fast. We hit 1K developers within 6 months of launch.' },
    { date: 'Jan 2023', title: 'Series A Funding', desc: 'Raised ₹5 crore to expand the team and build enterprise features.' },
    { date: 'Aug 2023', title: 'React Router 6 Migration', desc: 'Upgraded to the latest router with data API support across all pages.' },
    { date: 'Mar 2024', title: '50K Developers', desc: 'Our community grew to 50,000 active developers across 40+ countries.' },
    { date: 'Mar 2026', title: 'Today', desc: 'Continuing to push the boundaries of what\'s possible with React.' },
];

function MilestonesSection() {
    return (
        <section data-testid="milestones-section" style={{ marginBottom: '5rem' }}>
            <div className="page-header">
                <h2 className="page-title">Our Journey</h2>
                <p className="page-subtitle">
                    Every milestone on the road that brought us here.
                </p>
            </div>
            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                <div className="timeline">
                    {milestones.map((m, i) => (
                        <div key={i} className="timeline-item animate-fadeInUp" data-testid="milestone-item">
                            <div className="timeline-date">{m.date}</div>
                            <div className="timeline-title">{m.title}</div>
                            <div className="timeline-desc">{m.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default MilestonesSection;
