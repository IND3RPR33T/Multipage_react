import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.email) e.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
        if (!form.password) e.password = 'Password is required';
        else if (form.password.length < 6) e.password = 'Minimum 6 characters';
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

    return (
        <div className="auth-page" data-testid="login-page">
            <div className="auth-card animate-fadeInUp">
                <div className="auth-logo">
                    <h1>⚡ ReactApp</h1>
                    <p>Welcome back! Sign in to continue.</p>
                </div>

                {success && (
                    <div className="alert alert-success" data-testid="success-alert">
                        ✅ Login successful! Redirecting…
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate data-testid="login-form">
                    <div className="form-group">
                        <label htmlFor="login-email" className="form-label">
                            Email <span style={{ color: 'var(--secondary)' }}>*</span>
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            className={`form-input${errors.email ? ' error' : ''}`}
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            data-testid="email-input"
                        />
                        {errors.email && <span className="form-error" data-testid="email-error">⚠ {errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password" className="form-label">
                            Password <span style={{ color: 'var(--secondary)' }}>*</span>
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            className={`form-input${errors.password ? ' error' : ''}`}
                            placeholder="Your password"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            data-testid="password-input"
                        />
                        {errors.password && <span className="form-error" data-testid="password-error">⚠ {errors.password}</span>}
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                        disabled={loading}
                        data-testid="login-submit"
                    >
                        {loading ? '⏳ Signing in…' : 'Sign In →'}
                    </button>
                </form>

                <div className="divider">or</div>

                <div className="auth-footer">
                    Don't have an account? <Link to="/register">Create one</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;
