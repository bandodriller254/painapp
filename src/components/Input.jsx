import React from 'react';

const Input = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    error,
    required = false,
    name
}) => {
    return (
        <div style={{ marginBottom: 'var(--spacing-md)' }}>
            {label && (
                <label
                    style={{
                        display: 'block',
                        marginBottom: 'var(--spacing-xs)',
                        fontWeight: 500,
                        color: 'var(--color-text)'
                    }}
                >
                    {label} {required && <span style={{ color: 'var(--color-error)' }}>*</span>}
                </label>
            )}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                style={{
                    borderColor: error ? 'var(--color-error)' : 'var(--color-border)'
                }}
            />
            {error && (
                <span style={{ color: 'var(--color-error)', fontSize: 'var(--font-size-sm)', marginTop: '4px', display: 'block' }}>
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
