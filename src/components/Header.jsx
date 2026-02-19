import { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiGlobe } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Header.css';

const Header = () => {
    // Initialize theme from localStorage or system preference
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    const { language, toggleLanguage } = useLanguage();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <header className="header container">
            <div className="logo cursor-pointer">
                n7sed
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleLanguage}
                    className="theme-toggle"
                    aria-label="Toggle language"
                    title={language === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
                >
                    <span className="font-bold mr-2 text-sm">{language === 'en' ? 'AR' : 'EN'}</span>
                    <FiGlobe size={20} />
                </button>
                <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
                    {theme === 'light' ? <FiMoon size={24} /> : <FiSun size={24} />}
                </button>
            </div>
        </header>
    );
};

export default Header;
