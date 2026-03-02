import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../pages/Login';

const renderLogin = () =>
    render(
        <MemoryRouter>
            <Login />
        </MemoryRouter>
    );

describe('Login Page', () => {
    test('renders the login page', () => {
        renderLogin();
        expect(screen.getByTestId('login-page')).toBeInTheDocument();
    });

    test('renders the login form', () => {
        renderLogin();
        expect(screen.getByTestId('login-form')).toBeInTheDocument();
    });

    test('renders email input field', () => {
        renderLogin();
        expect(screen.getByTestId('email-input')).toBeInTheDocument();
    });

    test('renders password input field', () => {
        renderLogin();
        expect(screen.getByTestId('password-input')).toBeInTheDocument();
    });

    test('renders submit button', () => {
        renderLogin();
        expect(screen.getByTestId('login-submit')).toBeInTheDocument();
    });

    test('shows validation errors when form is submitted empty', async () => {
        renderLogin();
        fireEvent.click(screen.getByTestId('login-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('email-error')).toBeInTheDocument();
            expect(screen.getByTestId('password-error')).toBeInTheDocument();
        });
    });

    test('shows email format error for invalid email', async () => {
        renderLogin();
        fireEvent.change(screen.getByTestId('email-input'), { target: { value: 'invalid' } });
        fireEvent.change(screen.getByTestId('password-input'), { target: { value: 'password123' } });
        fireEvent.click(screen.getByTestId('login-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('email-error')).toHaveTextContent(/valid email/i);
        });
    });

    test('shows password length error for short password', async () => {
        renderLogin();
        fireEvent.change(screen.getByTestId('email-input'), { target: { value: 'user@test.com' } });
        fireEvent.change(screen.getByTestId('password-input'), { target: { value: '123' } });
        fireEvent.click(screen.getByTestId('login-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('password-error')).toHaveTextContent(/6/i);
        });
    });

    test('accepts valid email and password input', () => {
        renderLogin();
        const emailInput = screen.getByTestId('email-input');
        const passwordInput = screen.getByTestId('password-input');
        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        expect(emailInput.value).toBe('test@example.com');
        expect(passwordInput.value).toBe('password123');
    });

    test('renders link to register page', () => {
        renderLogin();
        expect(screen.getByRole('link', { name: /create one/i })).toBeInTheDocument();
    });
});
