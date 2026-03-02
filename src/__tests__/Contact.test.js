import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Contact from '../pages/Contact';

const renderContact = () =>
    render(
        <MemoryRouter>
            <Contact />
        </MemoryRouter>
    );

describe('Contact Page', () => {
    test('renders contact page container', () => {
        renderContact();
        expect(screen.getByTestId('contact-page')).toBeInTheDocument();
    });

    test('renders the contact form', () => {
        renderContact();
        expect(screen.getByTestId('contact-form')).toBeInTheDocument();
    });

    test('renders TextInputField for name', () => {
        renderContact();
        expect(screen.getByTestId('input-contact-name')).toBeInTheDocument();
    });

    test('renders TextInputField for email', () => {
        renderContact();
        expect(screen.getByTestId('input-contact-email')).toBeInTheDocument();
    });

    test('renders SelectInputField for subject', () => {
        renderContact();
        expect(screen.getByTestId('select-contact-subject')).toBeInTheDocument();
    });

    test('renders TextareaInputField for message', () => {
        renderContact();
        expect(screen.getByTestId('textarea-contact-message')).toBeInTheDocument();
    });

    test('renders submit button', () => {
        renderContact();
        expect(screen.getByTestId('contact-submit')).toBeInTheDocument();
    });

    test('shows validation errors when form submitted empty', async () => {
        renderContact();
        fireEvent.click(screen.getByTestId('contact-submit'));
        await waitFor(() => {
            // At least the name and email errors should appear
            expect(screen.getAllByText(/required|valid/i).length).toBeGreaterThan(0);
        });
    });

    test('accepts typed name input', () => {
        renderContact();
        const nameInput = screen.getByTestId('input-contact-name');
        fireEvent.change(nameInput, { target: { value: 'Jane Smith' } });
        expect(nameInput.value).toBe('Jane Smith');
    });

    test('accepts typed email input', () => {
        renderContact();
        const emailInput = screen.getByTestId('input-contact-email');
        fireEvent.change(emailInput, { target: { value: 'jane@example.com' } });
        expect(emailInput.value).toBe('jane@example.com');
    });

    test('accepts typed message textarea', () => {
        renderContact();
        const textarea = screen.getByTestId('textarea-contact-message');
        fireEvent.change(textarea, { target: { value: 'This is a test message.' } });
        expect(textarea.value).toBe('This is a test message.');
    });

    test('shows success alert on valid submission', async () => {
        renderContact();
        fireEvent.change(screen.getByTestId('input-contact-name'), { target: { value: 'Jane Smith' } });
        fireEvent.change(screen.getByTestId('input-contact-email'), { target: { value: 'jane@example.com' } });
        fireEvent.change(screen.getByTestId('select-contact-subject'), { target: { value: 'general' } });
        fireEvent.change(screen.getByTestId('textarea-contact-message'), {
            target: { value: 'This is a detailed message for testing purposes.' },
        });
        fireEvent.click(screen.getByTestId('contact-submit'));
        await waitFor(() => {
            expect(screen.getByTestId('contact-success')).toBeInTheDocument();
        });
    });

    test('renders 4 contact info items', () => {
        renderContact();
        expect(screen.getAllByTestId('contact-info-item').length).toBe(4);
    });
});
