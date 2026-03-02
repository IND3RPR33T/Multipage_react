import React from 'react';

/**
 * TextareaInputField — reusable multi-line textarea input component
 */
function TextareaInputField({ id, label, placeholder, value, onChange, error, required, rows = 5 }) {
    return (
        <div className="form-group" data-testid="textarea-input-field">
            <label htmlFor={id} className="form-label">
                {label} {required && <span style={{ color: 'var(--secondary)' }}>*</span>}
            </label>
            <textarea
                id={id}
                className={`form-input${error ? ' error' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                rows={rows}
                data-testid={`textarea-${id}`}
            />
            {error && <span className="form-error">⚠ {error}</span>}
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                {value.length} characters
            </div>
        </div>
    );
}

export default TextareaInputField;
