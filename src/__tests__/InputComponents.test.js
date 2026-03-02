import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TextInputField from '../components/contact/TextInputField';
import SelectInputField from '../components/contact/SelectInputField';
import TextareaInputField from '../components/contact/TextareaInputField';

// ─── TextInputField Tests ───────────────────────────────────────────────────

describe('TextInputField Component', () => {
    test('renders with data-testid', () => {
        render(
            <TextInputField
                id="test-text"
                label="Test Label"
                value=""
                onChange={() => { }}
            />
        );
        expect(screen.getByTestId('text-input-field')).toBeInTheDocument();
    });

    test('renders the label text', () => {
        render(
            <TextInputField id="test" label="Your Name" value="" onChange={() => { }} />
        );
        expect(screen.getByText('Your Name')).toBeInTheDocument();
    });

    test('renders the input with correct placeholder', () => {
        render(
            <TextInputField
                id="test"
                label="Email"
                placeholder="Enter email"
                value=""
                onChange={() => { }}
            />
        );
        expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
    });

    test('displays error message when error prop is passed', () => {
        render(
            <TextInputField
                id="test"
                label="Email"
                value=""
                onChange={() => { }}
                error="Email is required"
            />
        );
        expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
    });

    test('adds error class when error prop present', () => {
        render(
            <TextInputField
                id="test-err"
                label="Name"
                value=""
                onChange={() => { }}
                error="Required"
            />
        );
        expect(screen.getByTestId('input-test-err')).toHaveClass('error');
    });

    test('calls onChange when user types', () => {
        const handleChange = jest.fn();
        render(
            <TextInputField id="test-ch" label="Name" value="" onChange={handleChange} />
        );
        fireEvent.change(screen.getByTestId('input-test-ch'), {
            target: { value: 'Hello' },
        });
        expect(handleChange).toHaveBeenCalled();
    });

    test('shows required asterisk when required prop is set', () => {
        render(
            <TextInputField id="req" label="Field" value="" onChange={() => { }} required />
        );
        expect(screen.getByText('*')).toBeInTheDocument();
    });
});

// ─── SelectInputField Tests ─────────────────────────────────────────────────

describe('SelectInputField Component', () => {
    const options = [
        { value: 'a', label: 'Option A' },
        { value: 'b', label: 'Option B' },
    ];

    test('renders the select field wrapper', () => {
        render(
            <SelectInputField id="sel" label="Category" options={options} value="" onChange={() => { }} />
        );
        expect(screen.getByTestId('select-input-field')).toBeInTheDocument();
    });

    test('renders label text', () => {
        render(
            <SelectInputField id="sel" label="Choose One" options={options} value="" onChange={() => { }} />
        );
        expect(screen.getByText('Choose One')).toBeInTheDocument();
    });

    test('renders all option items', () => {
        render(
            <SelectInputField id="sel" label="Pick" options={options} value="" onChange={() => { }} />
        );
        expect(screen.getByText('Option A')).toBeInTheDocument();
        expect(screen.getByText('Option B')).toBeInTheDocument();
    });

    test('calls onChange on selection', () => {
        const handleChange = jest.fn();
        render(
            <SelectInputField
                id="sel-ch"
                label="Pick"
                options={options}
                value=""
                onChange={handleChange}
            />
        );
        fireEvent.change(screen.getByTestId('select-sel-ch'), { target: { value: 'a' } });
        expect(handleChange).toHaveBeenCalled();
    });

    test('displays error message', () => {
        render(
            <SelectInputField
                id="sel-err"
                label="Subject"
                options={options}
                value=""
                onChange={() => { }}
                error="Select a subject"
            />
        );
        expect(screen.getByText(/Select a subject/i)).toBeInTheDocument();
    });
});

// ─── TextareaInputField Tests ───────────────────────────────────────────────

describe('TextareaInputField Component', () => {
    test('renders the textarea wrapper', () => {
        render(
            <TextareaInputField id="msg" label="Message" value="" onChange={() => { }} />
        );
        expect(screen.getByTestId('textarea-input-field')).toBeInTheDocument();
    });

    test('renders label correctly', () => {
        render(
            <TextareaInputField id="msg" label="Your Message" value="" onChange={() => { }} />
        );
        expect(screen.getByText('Your Message')).toBeInTheDocument();
    });

    test('renders character count', () => {
        render(
            <TextareaInputField id="msg" label="Msg" value="Hello" onChange={() => { }} />
        );
        expect(screen.getByText(/5 characters/i)).toBeInTheDocument();
    });

    test('displays error message when error prop is passed', () => {
        render(
            <TextareaInputField
                id="msg-err"
                label="Msg"
                value=""
                onChange={() => { }}
                error="Message too short"
            />
        );
        expect(screen.getByText(/Message too short/i)).toBeInTheDocument();
    });

    test('calls onChange on typing', () => {
        const handleChange = jest.fn();
        render(
            <TextareaInputField id="msg-ch" label="Msg" value="" onChange={handleChange} />
        );
        fireEvent.change(screen.getByTestId('textarea-msg-ch'), {
            target: { value: 'Hello world' },
        });
        expect(handleChange).toHaveBeenCalled();
    });
});
