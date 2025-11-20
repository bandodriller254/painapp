import React from 'react';

const Card = ({ children, className = '', padding = true }) => {
    const style = {
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sm)',
        padding: padding ? 'var(--spacing-md)' : '0',
        overflow: 'hidden'
    };

    return (
        <div style={style} className={className}>
            {children}
        </div>
    );
};

export default Card;
