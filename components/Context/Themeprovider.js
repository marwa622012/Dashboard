'use client';
import { createContext, useContext, useEffect, useState } from 'react';

// Sidenav appearance: `theme` is the sidenav type (white / dark) and `accent`
// is the colour picked in the configurator. This is separate from DarkContext,
// which owns the page dark mode.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const [accent, setAccent] = useState('');

    // Restore the choice on load so the sidenav does not reset on refresh.
    useEffect(() => {
        const saved = window.localStorage.getItem('sidenav-theme');
        if (saved === 'dark' || saved === 'light') setTheme(saved);
    }, []);

    const applyTheme = (next) => {
        setTheme(next);
        window.localStorage.setItem('sidenav-theme', next);
    };

    const setDark = () => applyTheme('dark');
    const setLight = () => applyTheme('light');

    return (
        <ThemeContext.Provider value={{ theme, setDark, setLight, accent, setAccent }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
