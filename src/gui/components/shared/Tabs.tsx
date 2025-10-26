// src/gui/components/shared/Tabs.tsx

import React, { useState } from 'react';
import './Tabs.css';

interface Tab {
    id: string;
    label: string;
    content: React.ReactNode;
}

interface TabsProps {
    tabs: Tab[];
    defaultTab?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, defaultTab }) => {
    const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

    const currentTab = tabs.find((tab) => tab.id === activeTab);

    return (
        <div className="tabs-container">
            {/* Header con botones de tabs */}
            <div className="tabs-header">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Contenido del tab activo */}
            <div className="tabs-content">{currentTab?.content}</div>
        </div>
    );
};