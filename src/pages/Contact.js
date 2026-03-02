import React, { useState } from 'react';
import TextInputField from '../components/contact/TextInputField';
import SelectInputField from '../components/contact/SelectInputField';
import TextareaInputField from '../components/contact/TextareaInputField';

const subjectOptions = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'support', label: 'Technical Support' },
    { value: 'billing', label: 'Billing & Pricing' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'other', label: 'Other' },
];

function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required';
        if (!form.email) e.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
        if (!form.subject) e.subject = 'Please select a subject';
        if (!form.message.trim()) e.message = 'Message is required';
        else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="page-container" data-testid="contact-page">
            <div className="page-header">
                <h1 className="page-title">Get in Touch</h1>
                <p className="page-subtitle">
                    Have a question or want to collaborate? We'd love to hear from you.
                </p>
            </div>

            <div className="contact-layout">
                {/* Left: Info */}
                <div>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                        Contact Information
                    </h2>
                    {[
                        { icon: '📧', title: 'Email Us', text: 'hello@reactapp.dev' },
                        { icon: '📞', title: 'Call Us', text: '+91 98765 43210' },
                        { icon: '📍', title: 'Location', text: 'Bengaluru, Karnataka, India' },
                        { icon: '🕐', title: 'Office Hours', text: 'Mon–Fri, 9 AM – 6 PM IST' },
                    ].map((info, i) => (
                        <div key={i} className="contact-info-item" data-testid="contact-info-item">
                            <div className="contact-icon">{info.icon}</div>
                            <div className="contact-info-text">
                                <h4>{info.title}</h4>
                                <p>{info.text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right: Form */}
                <div>
                    {submitted && (
                        <div className="alert alert-success" data-testid="contact-success">
                            ✅ Message sent! We'll reply within 24 hours.
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        data-testid="contact-form"
                        className="animate-fadeInUp"
                    >
                        {/* Input component 1: Name text field */}
                        <TextInputField
                            id="contact-name"
                            label="Your Name"
                            type="text"
                            placeholder="John Doe"
                            value={form.name}
                            onChange={change('name')}
                            error={errors.name}
                            required
                        />

                        {/* Input component 2: Email text field */}
                        <TextInputField
                            id="contact-email"
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={change('email')}
                            error={errors.email}
                            required
                        />

                        {/* Input component 3: Subject select field */}
                        <SelectInputField
                            id="contact-subject"
                            label="Subject"
                            options={subjectOptions}
                            value={form.subject}
                            onChange={change('subject')}
                            error={errors.subject}
                            required
                        />

                        {/* Input component 4: Message textarea */}
                        <TextareaInputField
                            id="contact-message"
                            label="Message"
                            placeholder="Tell us more about your inquiry…"
                            value={form.message}
                            onChange={change('message')}
                            error={errors.message}
                            required
                            rows={6}
                        />

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            data-testid="contact-submit"
                        >
                            Send Message ✉
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;
