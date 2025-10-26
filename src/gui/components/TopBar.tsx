// src/gui/components/TopBar.tsx

import React from 'react';
import { PowerLED } from './shared/PowerLED';
import './TopBar.css';

interface TopBarProps {
    onThemeChange: (theme: 'dark' | 'light') => void;
    currentTheme: 'dark' | 'light';
}

export const TopBar: React.FC<TopBarProps> = ({ onThemeChange, currentTheme }) => {
    return (
        <div className="top-bar">
            <div className="top-bar-title">
                <PowerLED active={true} pulse={true} label="POWER" />
                <h1>Harmony Web</h1>
            </div>

            <div className="top-bar-controls">
                <div className="theme-selector">
                    <button
                        className={`theme-button ${currentTheme === 'dark' ? 'active' : ''}`}
                        onClick={() => onThemeChange('dark')}
                    >
                        Dark
                    </button>
                    <button
                        className={`theme-button ${currentTheme === 'light' ? 'active' : ''}`}
                        onClick={() => onThemeChange('light')}
                    >
                        Light
                    </button>
                </div>
            </div>
        </div>
    );
};