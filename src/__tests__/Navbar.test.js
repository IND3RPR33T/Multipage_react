import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';

describe('Navbar Component', () => {
    const renderNavbar = () =>
        render(
            <MemoryRouter>
                <Navbar />
            </MemoryRouter>
        );

    test('renders the Navbar element', () => {
        renderNavbar();
        expect(screen.getByTestId('navbar')).toBeInTheDocument();
    });

    test('renders the brand logo text', () => {
        renderNavbar();
        expect(screen.getByText(/ReactApp/i)).toBeInTheDocument();
    });

    test('renders Home navigation link', () => {
        renderNavbar();
        expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
    });

    test('renders About navigation link', () => {
        renderNavbar();
        expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument();
    });

    test('renders Contact navigation link', () => {
        renderNavbar();
        expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
    });

    test('renders Login navigation link', () => {
        renderNavbar();
        expect(screen.getByRole('link', { name: /login/i })).toBeInTheDocument();
    });

    test('renders Register navigation link', () => {
        renderNavbar();
        expect(screen.getByRole('link', { name: /register/i })).toBeInTheDocument();
    });
});
