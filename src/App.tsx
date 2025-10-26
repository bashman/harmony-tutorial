// src/App.tsx

import React, { useState, useEffect } from 'react';
import { TopBar } from './gui/components/TopBar';
import { SVGKnob } from './gui/components/shared/SVGKnob';
import { AnimatedSlider } from './gui/components/shared/AnimatedSlider';
import { AnimatedButton } from './gui/components/shared/AnimatedButton';
import { PowerLED } from './gui/components/shared/PowerLED';
import { Modal } from './gui/components/shared/Modal';
import { Tabs } from './gui/components/shared/Tabs';
import { themes, Themes, ThemeName } from './config/themes';
import './App.css';

function App() {
    const [theme, setTheme] = useState<ThemeName>('dark');
    const [knobValue, setKnobValue] = useState(0.5);
    const [sliderValue, setSliderValue] = useState(0.7);
    const [modalOpen, setModalOpen] = useState(false);

    // Aplicar tema al DOM
    useEffect(() => {
        const selectedTheme: Themes = themes[theme];
        const root = document.documentElement;

        // Aplicar colores UI al CSS
        Object.entries(selectedTheme.ui).forEach(([key, value]) => {
            const cssVar = `--${key
                .replace(/([A-Z])/g, '-$1')
                .toLowerCase()}`;
            root.style.setProperty(cssVar, value);
        });
    }, [theme]);

    return (
        <div className="app">
            <TopBar onThemeChange={setTheme} currentTheme={theme} />

            <div className="app-content">
                <div className="demo-section">
                    <h2>Componentes de Demostración</h2>

                    {/* Knobs */}
                    <div className="demo-group">
                        <h3>SVG Knobs</h3>
                        <div className="demo-row">
                            <SVGKnob
                                value={knobValue}
                                onChange={setKnobValue}
                                label="Volume"
                                min={0}
                                max={100}
                            />
                            <SVGKnob
                                value={0.3}
                                onChange={() => {}}
                                label="Frequency"
                                min={20}
                                max={20000}
                                valueFormatter={(v) => `${Math.round(v)} Hz`}
                            />
                            <SVGKnob
                                value={0.8}
                                onChange={() => {}}
                                label="Resonance"
                                size={80}
                                min={0}
                                max={10}
                                step={0.1}
                            />
                        </div>
                    </div>

                    {/* Sliders */}
                    <div className="demo-group">
                        <h3>Animated Sliders</h3>
                        <div style={{ width: '300px' }}>
                            <AnimatedSlider
                                value={sliderValue}
                                onChange={setSliderValue}
                                label="Attack Time"
                                min={0}
                                max={2}
                                step={0.01}
                            />
                            <br />
                            <AnimatedSlider
                                value={0.5}
                                onChange={() => {}}
                                label="BPM"
                                min={30}
                                max={240}
                                step={1}
                            />
                        </div>
                    </div>

                    {/* LEDs */}
                    <div className="demo-group">
                        <h3>Power LEDs</h3>
                        <div className="demo-row">
                            <PowerLED active={true} label="Active" pulse={true} />
                            <PowerLED active={false} label="Inactive" />
                            <PowerLED
                                active={true}
                                label="Red"
                                color="#ff6b6b"
                                size={16}
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="demo-group">
                        <h3>Animated Buttons</h3>
                        <div className="demo-row">
                            <AnimatedButton onClick={() => setModalOpen(true)}>
                                Open Modal
                            </AnimatedButton>
                            <AnimatedButton variant="filled">Filled Button</AnimatedButton>
                            <AnimatedButton variant="danger">Delete</AnimatedButton>
                            <AnimatedButton size="small">Small</AnimatedButton>
                            <AnimatedButton size="large">Large</AnimatedButton>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal con Tabs */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
                <h2>Synth Editor</h2>
                <Tabs
                    tabs={[
                        {
                            id: 'oscillators',
                            label: 'Oscillators',
                            content: (
                                <div>
                                    <p>Oscillator controls will go here...</p>
                                    <SVGKnob
                                        value={0.5}
                                        onChange={() => {}}
                                        label="Detune"
                                        min={-100}
                                        max={100}
                                    />
                                </div>
                            ),
                        },
                        {
                            id: 'filter',
                            label: 'Filter',
                            content: <div><p>Filter controls will go here...</p></div>,
                        },
                        {
                            id: 'envelope',
                            label: 'Envelope',
                            content: <div><p>Envelope controls will go here...</p></div>,
                        },
                    ]}
                />
            </Modal>
        </div>
    );
}

export default App;