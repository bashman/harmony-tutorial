// src/gui/components/shared/AnimatedButton.tsx

import React from 'react';
import './AnimatedButton.css';

interface AnimatedButtonProps {
    onClick?: () => void;
    children: React.ReactNode;
    variant?: 'outline' | 'filled' | 'danger';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    icon?: React.ReactNode;  // Opcional: icono a la izquierda
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
                                                                  onClick,
                                                                  children,
                                                                  variant = 'outline',
                                                                  size = 'medium',
                                                                  disabled = false,
                                                                  icon,
                                                              }) => {
    const classNames = [
        'animated-button',
        variant !== 'outline' && `variant-${variant}`,
        size !== 'medium' && `size-${size}`,
        disabled && 'disabled',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button className={classNames} onClick={onClick} disabled={disabled}>
            {icon && <span>{icon}</span>}
            <span>{children}</span>
        </button>
    );
};