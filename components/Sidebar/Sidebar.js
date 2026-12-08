"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from '../Context/ThemeProvider';
import {Box, CalendarDays, CreditCard, Earth, Menu, NotebookPen, NotebookText, TvMinimal, UserPen} from 'lucide-react';
import './Sidebar.css';

const links = [
    { href: '/Dashboard', label: 'Dashboard', icon: TvMinimal, color: 'rgba(94,114,228)' },
    { href: '/Tables', label: 'Tables', icon: CalendarDays, color: 'rgb(251 99 64)' },
    { href: '/Billing', label: 'Billing', icon: CreditCard, color: 'rgb(45 206 137)' },
    { href: '/virtual-reality', label: 'Virtual Reality', icon: Box, color: 'rgb(17 205 239)' },
    { href: '/rtl', label: 'RTL', icon: Earth, color: 'rgb(245 54 92)' },
];

const accountLinks = [
    { href: '/profile', label: 'Profile', icon: UserPen, color: 'currentColor' },
    { href: '/Signin', label: 'Sign in', icon: NotebookText, color: 'rgb(251 99 64)' },
    { href: '/Signup', label: 'Sign up', icon: NotebookPen, color: 'rgb(17 205 239)' },
];

export default function Sidebar() {
const pathname = usePathname();
const [showSidebar, setShowSidebar] = useState(false);
const { theme, accent } = useTheme();

// `li` must sit inside the `ul`, so the link goes inside the list item.
const item = ({ href, label, icon: Icon, color }) => {
    const active = pathname === href;
    return (
        <li key={href} className={`mb-4 ${active ? 'fw-bold text-dark' : 'text-secondary'}`}>
            <Link
                className="link-underline link-underline-opacity-0 d-block"
                href={href}
                aria-current={active ? 'page' : undefined}
            >
                <Icon color={color} size={20} className="me-2" />{label}
            </Link>
        </li>
    );
};

return (
    <>
    <button
        className="sidebar-toggle-btn"
        onClick={() => setShowSidebar(true)}
        aria-label="Open the menu"
        aria-expanded={showSidebar}
    >
        <Menu size={24} />
    </button>
    <div
        className={`side ${theme === 'dark' ? 'bg-dark text-white' : 'bg-white text-dark'} ${showSidebar ? 'show' : ''}`}
        style={accent ? { background: accent } : undefined}
    >
        <div className="sidebar-close-btn">
            <button className="btn btn-sm" onClick={() => setShowSidebar(false)} aria-label="Close the menu">✖</button>
        </div>

        <div className="side-container">
            <div className="text-center my-4">
            <span>
                <Image className="side-logo" src="/images/images/logo-ct-dark.png" width={40} height={40} alt="Argon Dashboard 2 logo" />
            </span>
            <span className="fs-6">Argon Dashboard 2</span>
        </div>
        <hr className="mx-4" />
        <ul className="list-unstyled ms-4 ps-3">
            {links.map((link) => item(link))}
            <li className="text-secondary mb-4 ">ACCOUNT PAGES</li>
            {accountLinks.map((link) => item(link))}
        </ul>
        </div>
    </div>
    </>
);
}
