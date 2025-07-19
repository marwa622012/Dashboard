'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import './Dark.css';
const DarkContext = createContext();

export function DarkProvider({ children }) {
    const [isDark, setIsDark] = useState(false);

  // عند تحميل الصفحة نقرأ من localStorage
useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
    setIsDark(true);
    document.body.classList.add('dark-mode');
        // document.body.classList.add('bg-dark ');

    }
}, []);

  // عند تغيير الثيم نخزن في localStorage ونغير كلاس الـ body
    const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');

    if (newTheme) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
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
