import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Register from '../pages/Register';

const renderRegister = () =>
    render(
        <MemoryRouter>
            <Register />
        </MemoryRouter>
    );

describe('Register Page', () => {
    test('renders the register page container', () => {
        renderRegister();
        expect(screen.getByTestId('register-page')).toBeInTheDocument();
    });

    test('renders the registration form', () => {
        renderRegister();
        expect(screen.getByTestId('register-form')).toBeInTheDocument();
    });

    test('renders all 4 input fields', () => {
        renderRegister();
        expect(screen.getByTestId('name-input')).toBeInTheDocument();
        expect(screen.getByTestId('email-input')).toBeInTheDocument();
        expect(screen.getByTestId('password-input')).toBeInTheDocument();
        expect(screen.getByTestId('confirm-input')).toBeInTheDocument();
    });

    test('renders submit button', () => {
        renderRegister();
        expect(screen.getByTestId('register-submit')).toBeInTheDocument();
    });

    test('shows validation errors when submitted empty', async () => {
        renderRegister();
        fireEvent.click(screen.getByTestId('register-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('name-error')).toBeInTheDocument();
            expect(screen.getByTestId('email-error')).toBeInTheDocument();
            expect(screen.getByTestId('password-error')).toBeInTheDocument();
        });
    });

    test('shows password mismatch error', async () => {
        renderRegister();
        fireEvent.change(screen.getByTestId('name-input'), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByTestId('email-input'), { target: { value: 'john@test.com' } });
        fireEvent.change(screen.getByTestId('password-input'), { target: { value: 'password123' } });
        fireEvent.change(screen.getByTestId('confirm-input'), { target: { value: 'different456' } });
        fireEvent.click(screen.getByTestId('register-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('confirm-error')).toHaveTextContent(/do not match/i);
        });
    });

    test('shows short password error', async () => {
        renderRegister();
        fireEvent.change(screen.getByTestId('name-input'), { target: { value: 'John' } });
        fireEvent.change(screen.getByTestId('email-input'), { target: { value: 'john@test.com' } });
        fireEvent.change(screen.getByTestId('password-input'), { target: { value: 'abc' } });
        fireEvent.click(screen.getByTestId('register-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('password-error')).toHaveTextContent(/8/i);
        });
    });

    test('renders sign in link', () => {
        renderRegister();
        expect(screen.getByRole('link', { name: /sign in/i })).toBeInTheDocument();
    });
});
