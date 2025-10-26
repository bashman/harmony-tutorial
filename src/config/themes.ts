// src/config/themes.ts

export interface Themes {
    name: string;

    // for visualizer ??
    visualizer: {
        background: string;
        armColor: string;
        noteColor: string;
        noteActiveColor: string;
        triggerBarColor: string;
        triggerBarActiveColor: string;
        playheadColor: string;
        textColor: string;
    };

    // IMPORTANT
    ui: {
        colorPrimary: string;
        colorSecondary: string;
        colorTertiary: string;
        colorBgPrimary: string;
        colorBgSecondary: string;
        colorBgTertiary: string;
        colorAccent: string;
        colorText: string;
        colorTextSecondary: string;
        colorBorder: string;
        colorShadow: string;
        colorKnobTrack: string; //for knobs
        colorKnobFill: string; //for knobs
        colorKnobIndicator: string; //for knobs

    };

}

// default theme
export const darkTheme: Themes =
    {
        name: 'dark',

        visualizer: {
            background: '#0a0a0a',
            armColor: '#6bc5cf',
            noteColor: '#5fb4be',
            noteActiveColor: '#ff6b6b', // FIGMA ISSUE MMMMMM ?
            triggerBarColor: '#4a9da6',
            triggerBarActiveColor: '#6bc5cf',
            playheadColor: '#ffffff',
            textColor: '#ffffff'
        },

        ui: {

            colorPrimary: '#6bc5cf',
            colorSecondary: '#5fb4be',
            colorTertiary: '#4a9da6',
            colorBgPrimary: '#0a0a0a',
            colorBgSecondary: '#0f1419',
            colorBgTertiary: '#1a2632',
            colorAccent: '#ff6b6b', // FIGMA ISSUE MMMMMM ?
            colorText: '#FFFFFF',
            colorTextSecondary: '#a0a0a0',
            colorBorder: '#2a3f4a',
            colorShadow: 'rgba(0, 0, 0, 0.5)',
            colorKnobTrack: '#1a2632', //for knobs
            colorKnobFill: '#6bc5cf', //for knobs
            colorKnobIndicator: '#ffffff', //for knobs
        }

    }


// default theme
export const lightTheme: Themes =
    {
        name: 'light',

        visualizer: {
            background: '#ffffff',
            armColor: '#3a9da6',
            noteColor: '#2a8d96',
            noteActiveColor: '#e63946',
            triggerBarColor: '#4a9da6',
            triggerBarActiveColor: '#3a9da6',
            playheadColor: '#000000',
            textColor: '#000000',
        },

        ui: {
            colorPrimary: '#3a9da6',
            colorSecondary: '#2a8d96',
            colorTertiary: '#1a7d86',
            colorAccent: '#e63946',
            colorBgPrimary: '#ffffff',
            colorBgSecondary: '#f5f5f5',
            colorBgTertiary: '#e0e0e0',
            colorText: '#000000',
            colorTextSecondary: '#666666',
            colorBorder: '#cccccc',
            colorShadow: 'rgba(0, 0, 0, 0.1)',
            colorKnobTrack: '#0e0e0e', //for knobs
            colorKnobFill: '#3a9da6', //for knobs
            colorKnobIndicator: '#000000', //for knobs
        }
    }

export const themes = {dark: darkTheme, light: lightTheme};
export type ThemeName = keyof typeof themes;
