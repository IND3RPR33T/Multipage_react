import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../components/shared/Footer';

describe('Footer Component', () => {
    test('renders the footer element', () => {
        render(<Footer />);
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    test('displays brand name in footer', () => {
        render(<Footer />);
        expect(screen.getAllByText(/ReactApp/i).length).toBeGreaterThan(0);
    });

    test('displays copyright text', () => {
        render(<Footer />);
        expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
    });

    test('displays current year in footer', () => {
        render(<Footer />);
        const year = new Date().getFullYear().toString();
        expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
    });
});
