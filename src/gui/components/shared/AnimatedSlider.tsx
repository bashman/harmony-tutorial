// src/gui/components/shared/AnimatedSlider.tsx

import React, {useRef, useState, useEffect} from 'react';
import './AnimatedSlider.css';

interface AnimatedSliderProps {
    value: number;          // Valor actual (0-1 normalizado)
    onChange: (value: number) => void;
    label?: string;
    min?: number;
    max?: number;
    step?: number;
    defaultValue?: number;
    disabled?: boolean;
    showValue?: boolean;
    valueFormatter?: (value: number) => string;
}

export const AnimatedSlider: React.FC<AnimatedSliderProps> = ({
                                                                  value,
                                                                  onChange,
                                                                  label = '',
                                                                  min = 0,
                                                                  max = 100,
                                                                  step = 1,
                                                                  defaultValue = 0.5,
                                                                  disabled = false,
                                                                  showValue = true,
                                                                  valueFormatter,
                                                              }) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    // Convertir valor normalizado a valor real
    const denormalizedValue = min + value * (max - min);

    // Formatear valor para display
    const displayValue = valueFormatter
        ? valueFormatter(denormalizedValue)
        : denormalizedValue.toFixed(step < 1 ? 2 : 0);

    // Calcular posición del thumb (en porcentaje)
    const thumbPosition = value * 100;

    // Actualizar valor basado en posición del mouse
    const updateValueFromMouseEvent = (e: MouseEvent | React.MouseEvent) => {
        if (disabled || !trackRef.current) return;

        const rect = trackRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(1, x / rect.width));

        let newValue = percentage;

        // Aplicar step
        if (step) {
            const steps = Math.round(newValue * (max - min) / step);
            newValue = (steps * step) / (max - min);
            newValue = Math.max(0, Math.min(1, newValue));
        }

        onChange(newValue);
    };

    // Manejo de mouse down en track o thumb
    const handleMouseDown = (e: React.MouseEvent) => {
        if (disabled) return;
        e.preventDefault();
        setIsDragging(true);
        updateValueFromMouseEvent(e);
    };

    // Manejo de mouse move y up global
    useEffect(() => {
        if (!isDragging) return;

        const handleMouseMove = (e: MouseEvent) => {
            updateValueFromMouseEvent(e);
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
    }, [isDragging, disabled, min, max, step]);

    // Doble click para reset
    const handleDoubleClick = () => {
        if (disabled) return;
        onChange(defaultValue);
    };

    return (
        <div className="animated-slider-container">
            {/* Header con label y valor */}
            <div className="animated-slider-header">
                {label && <div className="animated-slider-label">{label}</div>}
                {showValue && <div className="animated-slider-value">{displayValue}</div>}
            </div>

            {/* Track y thumb */}
            <div
                ref={trackRef}
                className={`animated-slider-track-container ${disabled ? 'disabled' : ''}`}
                onMouseDown={handleMouseDown}
                onDoubleClick={handleDoubleClick}
            >
                <div className="animated-slider-track">
                    {/* Fill (barra de progreso) */}
                    <div
                        className="animated-slider-fill"
                        style={{width: `${thumbPosition}%`}}
                    />
                </div>

                {/* Thumb (botón deslizante) */}
                <div
                    className="animated-slider-thumb"
                    style={{left: `${thumbPosition}%`}}
                />
            </div>
        </div>
    );
};