// src/gui/components/shared/SVGKnob.tsx

import React, { useRef, useState, useEffect } from 'react';

interface SVGKnobProps {
    value: number;          // Valor actual (0-1 normalizado)
    onChange: (value: number) => void;
    label?: string;         // Texto del label
    size?: number;          // Tamaño del knob en pixels
    min?: number;           // Valor mínimo (para display)
    max?: number;           // Valor máximo (para display)
    step?: number;          // Paso de incremento
    defaultValue?: number;  // Valor por defecto (para reset)
    disabled?: boolean;     // Knob deshabilitado
    showValue?: boolean;    // Mostrar valor numérico
    valueFormatter?: (value: number) => string; // Formatear display
}

export const SVGKnob: React.FC<SVGKnobProps> = ({
                                                    value,
                                                    onChange,
                                                    label = '',
                                                    size = 60,
                                                    min = 0,
                                                    max = 100,
                                                    step = 1,
                                                    defaultValue = 0.5,
                                                    disabled = false,
                                                    showValue = true,
                                                    valueFormatter,
                                                }) => {
    const knobRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startY, setStartY] = useState(0);
    const [startValue, setStartValue] = useState(0);

    // Convertir valor normalizado (0-1) a valor real (min-max)
    const denormalizedValue = min + value * (max - min);

    // Formatear valor para display
    const displayValue = valueFormatter
        ? valueFormatter(denormalizedValue)
        : denormalizedValue.toFixed(step < 1 ? 2 : 0);

    // Ángulo del knob (270 grados de rotación total)
    // -135° a +135°
    const angle = -135 + value * 270;

    // Manejo de mouse down
    const handleMouseDown = (e: React.MouseEvent) => {
        if (disabled) return;
        e.preventDefault();
        setIsDragging(true);
        setStartY(e.clientY);
        setStartValue(value);
    };

    // Manejo de mouse move (global)
    useEffect(() => {
        if (!isDragging) return;

        const handleMouseMove = (e: MouseEvent) => {
            const deltaY = startY - e.clientY; // Invertido: arriba = incremento
            const sensitivity = 0.005; // Ajustar sensibilidad
            const delta = deltaY * sensitivity;

            let newValue = startValue + delta;
            newValue = Math.max(0, Math.min(1, newValue)); // Clamp [0, 1]

            // Aplicar step
            if (step) {
                const steps = Math.round(newValue * (max - min) / step);
                newValue = (steps * step) / (max - min);
                newValue = Math.max(0, Math.min(1, newValue));
            }

            onChange(newValue);
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, startY, startValue, onChange, min, max, step]);

    // Doble click para reset
    const handleDoubleClick = () => {
        if (disabled) return;
        onChange(defaultValue);
    };

    // Manejo de scroll (opcional)
    const handleWheel = (e: React.WheelEvent) => {
        if (disabled) return;
        e.preventDefault();
        const delta = -e.deltaY * 0.001;
        let newValue = value + delta;
        newValue = Math.max(0, Math.min(1, newValue));
        onChange(newValue);
    };

    return (
        <div
            ref={knobRef}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--spacing-xs)',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
            }}
            onMouseDown={handleMouseDown}
            onDoubleClick={handleDoubleClick}
            onWheel={handleWheel}
            className="no-select"
        >
            {/* SVG Knob */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                style={{ overflow: 'visible' }}
            >
                {/* Track (círculo de fondo) */}
                <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="var(--color-knob-track)"
                    stroke="var(--color-border)"
                    strokeWidth="2"
                />

                {/* Fill arc (arco de progreso) */}
                <path
                    d={describeArc(50, 50, 38, -135, angle)}
                    fill="none"
                    stroke="var(--color-knob-fill)"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* Indicador (línea que apunta al valor) */}
                <g transform={`rotate(${angle} 50 50)`}>
                    <line
                        x1="50"
                        y1="20"
                        x2="50"
                        y2="30"
                        stroke="var(--color-knob-indicator)"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </g>

                {/* Centro decorativo */}
                <circle
                    cx="50"
                    cy="50"
                    r="8"
                    fill="var(--color-bg-secondary)"
                    stroke="var(--color-border)"
                    strokeWidth="1"
                />
            </svg>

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

            {/* Valor */}
            {showValue && (
                <div
                    style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-text)',
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                    }}
                >
                    {displayValue}
                </div>
            )}
        </div>
    );
};

// Función helper para generar path de arco SVG
function describeArc(
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number
): string {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return [
        'M', start.x, start.y,
        'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    ].join(' ');
}

function polarToCartesian(
    centerX: number,
    centerY: number,
    radius: number,
    angleInDegrees: number
): { x: number; y: number } {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
        x: centerX + radius * Math.cos(angleInRadians),
        y: centerY + radius * Math.sin(angleInRadians),
    };
}