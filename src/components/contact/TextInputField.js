import React from 'react';

/**
 * TextInputField — reusable single-line text / email / tel input component
 */
function TextInputField({ id, label, type = 'text', placeholder, value, onChange, error, required }) {
    return (
        <div className="form-group" data-testid="text-input-field">
            <label htmlFor={id} className="form-label">
                {label} {required && <span style={{ color: 'var(--secondary)' }}>*</span>}
            </label>
            <input
                id={id}
                type={type}
                className={`form-input${error ? ' error' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                data-testid={`input-${id}`}
            />
            {error && <span className="form-error">⚠ {error}</span>}
        </div>
    );
}

export default TextInputField;
