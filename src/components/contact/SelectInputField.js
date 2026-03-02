import React from 'react';

/**
 * SelectInputField — reusable dropdown select input component
 */
function SelectInputField({ id, label, options = [], value, onChange, error, required }) {
    return (
        <div className="form-group" data-testid="select-input-field">
            <label htmlFor={id} className="form-label">
                {label} {required && <span style={{ color: 'var(--secondary)' }}>*</span>}
            </label>
            <select
                id={id}
                className={`form-input${error ? ' error' : ''}`}
                value={value}
                onChange={onChange}
                required={required}
                data-testid={`select-${id}`}
                style={{ cursor: 'pointer' }}
            >
                <option value="" disabled>
                    — Select an option —
                </option>
                {options.map((opt, i) => (
                    <option key={i} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <span className="form-error">⚠ {error}</span>}
        </div>
    );
}

export default SelectInputField;
