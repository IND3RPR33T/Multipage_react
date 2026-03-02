import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Full name is required';
        if (!form.email) e.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
        if (!form.password) e.password = 'Password is required';
        else if (form.password.length < 8) e.password = 'Minimum 8 characters';
        if (!form.confirm) e.confirm = 'Please confirm password';
        else if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            setTimeout(() => navigate('/'), 1500);
        }, 1000);
    };

    const field = (key) => ({
        value: form[key],
        onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    });

    return (
        <div className="auth-page" data-testid="register-page">
            <div className="auth-card animate-fadeInUp">
                <div className="auth-logo">
                    <h1>⚡ ReactApp</h1>
                    <p>Create your account — it's free!</p>
                </div>

                {success && (
                    <div className="alert alert-success" data-testid="register-success">
                        🎉 Account created! Redirecting…
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate data-testid="register-form">
                    {[
                        { id: 'reg-name', key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                        { id: 'reg-email', key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
                        { id: 'reg-password', key: 'password', label: 'Password', type: 'password', placeholder: 'Min 8 characters' },
                        { id: 'reg-confirm', key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password' },
                    ].map(({ id, key, label, type, placeholder }) => (
                        <div className="form-group" key={key}>
                            <label htmlFor={id} className="form-label">
                                {label} <span style={{ color: 'var(--secondary)' }}>*</span>
                            </label>
                            <input
                                id={id}
                                type={type}
                                className={`form-input${errors[key] ? ' error' : ''}`}
                                placeholder={placeholder}
                                data-testid={`${key}-input`}
                                {...field(key)}
                            />
                            {errors[key] && (
                                <span className="form-error" data-testid={`${key}-error`}>⚠ {errors[key]}</span>
                            )}
                        </div>
                    ))}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                        disabled={loading}
                        data-testid="register-submit"
                    >
                        {loading ? '⏳ Creating account…' : 'Create Account →'}
                    </button>
                </form>

                <div className="divider">or</div>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;
