// src/gui/components/shared/PowerLED.tsx

import React from 'react';

interface PowerLEDProps {
    active: boolean;       // LED encendido o apagado
    color?: string;        // Color del LED (CSS)
    size?: number;         // Tamaño en pixels
    label?: string;        // Label del LED
    pulse?: boolean;       // Animación de pulsación
}

export const PowerLED: React.FC<PowerLEDProps> = ({
                                                      active,
                                                      color = 'var(--color-primary)',
                                                      size = 12,
                                                      label = '',
                                                      pulse = false,
                                                  }) => {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
            }}
        >
            {/* LED circle */}
            <div
                style={{
                    position: 'relative',
                    width: size,
                    height: size,
                    borderRadius: '50%',
                    backgroundColor: active ? color : 'var(--color-bg-tertiary)',
                    border: `2px solid ${active ? color : 'var(--color-border)'}`,
                    boxShadow: active
                        ? `0 0 ${size / 2}px ${color}, 0 0 ${size}px ${color}`
                        : 'none',
                    transition: 'all var(--transition-normal)',
                    animation: active && pulse ? 'pulse 2s ease-in-out infinite' : 'none',
                }}
            >
                {/* Inner glow */}
                {active && (
                    <div
                        style={{
                            position: 'absolute',
                            top: '20%',
                            left: '20%',
                            width: '40%',
                            height: '40%',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            filter: 'blur(2px)',
                        }}
                    />
                )}
            </div>

            {/* Label */}
            {label && (
                <div
                    style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-text-secondary)',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                    }}
                >
                    {label}
                </div>
            )}

            {/* Añadir animación de pulse al CSS global */}
            <style>
                {`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
              transform: scale(1);
            }
            50% {
              opacity: 0.7;
              transform: scale(0.95);
            }
          }
        `}
            </style>
        </div>
    );
};