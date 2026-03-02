import React from 'react';
import { Link } from 'react-router-dom';

const plans = [
    {
        name: 'Free',
        price: '₹0',
        per: '/month',
        features: ['5 Projects', '2 Team Members', 'Community Support', 'Basic Analytics'],
        featured: false,
    },
    {
        name: 'Pro',
        price: '₹499',
        per: '/month',
        features: ['Unlimited Projects', '10 Team Members', 'Priority Support', 'Advanced Analytics', 'Custom Domain'],
        featured: true,
    },
    {
        name: 'Enterprise',
        price: '₹1999',
        per: '/month',
        features: ['Unlimited Everything', 'Unlimited Members', 'Dedicated Support', 'SLA Guarantee', 'SSO & SAML'],
        featured: false,
    },
];

function PricingSection() {
    return (
        <section data-testid="pricing-section" style={{ marginBottom: '5rem' }}>
            <div className="page-header">
                <h2 className="page-title">Simple Pricing</h2>
                <p className="page-subtitle">Choose the plan that works best for your team.</p>
            </div>
            <div className="grid-3" style={{ alignItems: 'center' }}>
                {plans.map((plan, i) => (
                    <div
                        key={i}
                        className={`pricing-card${plan.featured ? ' featured' : ''}`}
                        data-testid="pricing-card"
                    >
                        <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>
                            {plan.name}
                        </div>
                        <div className="pricing-price">
                            {plan.price}
                            <span>{plan.per}</span>
                        </div>
                        <ul className="pricing-features">
                            {plan.features.map((f, j) => (
                                <li key={j}>✓ {f}</li>
                            ))}
                        </ul>
                        <Link
                            to="/register"
                            className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ width: '100%', marginTop: '0.5rem' }}
                        >
                            Get Started
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default PricingSection;
