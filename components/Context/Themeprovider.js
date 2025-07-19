'use client';
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
const [theme, setTheme] = useState('light');

const setDark = () => setTheme('dark');
const setLight = () => setTheme('light');


return (
    <ThemeContext.Provider value={{  theme, setDark, setLight }}>
        {children}
    </ThemeContext.Provider>
);
}

export function useTheme() {
return useContext(ThemeContext);
}
