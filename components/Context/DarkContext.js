'use client';
import { createContext, useContext, useEffect, useState } from 'react';

// Owns the page dark mode (the `dark-mode` class on <body>).
const DarkContext = createContext(null);

export function DarkProvider({ children }) {
    const [isDark, setIsDark] = useState(false);

    // Restore the saved theme on load.
    useEffect(() => {
        const savedTheme = window.localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDark(true);
            document.body.classList.add('dark-mode');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDark;
        setIsDark(newTheme);
        window.localStorage.setItem('theme', newTheme ? 'dark' : 'light');
        document.body.classList.toggle('dark-mode', newTheme);
    };

    return (
        <DarkContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </DarkContext.Provider>
    );
}

export function useDarkContext() {
    return useContext(DarkContext);
}
