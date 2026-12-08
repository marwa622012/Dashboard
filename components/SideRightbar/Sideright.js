'use client';
import { useState } from 'react';
import './Sideright.css';
import { useTheme } from '../Context/ThemeProvider';
import { Star, X } from 'lucide-react';
import Link from 'next/link';
import { useNavContext } from '../Context/NavContext';
import { useDarkContext } from '../Context/DarkContext';

const accents = [
    { className: 'test1', label: 'Violet', gradient: 'linear-gradient(to right, #825ee4, #5e72e4)' },
    { className: 'test2', label: 'Black', gradient: '#000000' },
    { className: 'test3', label: 'Blue', gradient: 'linear-gradient(to right, #11cdef, #1171ef)' },
    { className: 'test4', label: 'Green', gradient: 'linear-gradient(to right, #2dcecc, #2dce89)' },
    { className: 'test5', label: 'Orange', gradient: 'linear-gradient(to right, #fbb140, #fb6340)' },
    { className: 'test6', label: 'Red', gradient: 'linear-gradient(to right, #f56036, #f5365c)' },
];

const DOCS_URL = 'https://www.creative-tim.com/learning-lab/nextjs/overview/argon-dashboard';

export default function Sideright() {
const [isOpen, setIsOpen] = useState(false);
const { setDark, setLight, theme, setAccent } = useTheme();
const [navbarFixed, setNavbarFixed] = useState(false);
const { background, setbackground } = useNavContext();
const { isDark, toggleTheme } = useDarkContext();

const handleNavbarFixed = () => {
    setNavbarFixed(!navbarFixed);
    setbackground(!background);
};

return (
    <div>
    <button
        onClick={() => setIsOpen(!isOpen)}
        className="sideright-button"
        aria-label="Open the dashboard configurator"
        aria-expanded={isOpen}
    >
    </button>
    {isOpen && (
        <div className="sideright rounded ps-5 pe-3 py-4 shadow">
            <div className='d-flex justify-content-between'>
                <div>
                    <h4>Argon Configurator</h4>
                    <h6 className='opacity-50'>See our dashboard options.</h6></div>
                <div>
                    <button className="border-0 bg-transparent p-0" onClick={() => setIsOpen(false)} aria-label="Close the configurator">
                        <X />
                    </button>
                </div>
            </div>
            <hr/>
            <h6 className='mt-4'>Sidebar Colors</h6>
            {accents.map((accent) => (
                <button
                    key={accent.className}
                    type="button"
                    aria-label={`Sidebar colour: ${accent.label}`}
                    onClick={() => setAccent(accent.gradient)}
                    className={`test ${accent.className} rounded-circle d-inline-block me-3 border-0`}
                />
            ))}
            <h6 className='mt-5'>Sidenav Type</h6>
            <h6 className='opacity-50'>Choose between 2 different sidenav types.</h6>
            <div>
                <div className='d-inline-block me-2'><button className={` test8 border border-0 px-4 py-2 text-white rounded-3 ${ theme === 'light' ? 'bg-light text-dark border border-1' : 'bg-transparent text-secondary border-0'}`}
            onClick={setLight}>White</button></div>
                <div className='d-inline-block rounded-5 border-0 '><button  className={ `test7 border border-0 px-4 py-2 rounded-3  ${  theme === 'dark' ? 'bg-black text-light' : 'bg-transparent text-darkpurple border-0'}`}
                    onClick={setDark} >  Dark</button></div>
            </div>
            <div className='d-flex justify-content-between mt-4'>
                <h6 id="navbar-fixed-label">Navbar Fixed</h6>
                <button
                    type="button"
                    role="switch"
                    aria-checked={navbarFixed}
                    aria-labelledby="navbar-fixed-label"
                    className={`toggle border-0 ${navbarFixed ? 'active' : ''}`}
                    onClick={handleNavbarFixed}
                />
                </div>
            <hr/>
            <div className='d-flex justify-content-between mt-3'>
                <h6 id="dark-mode-label">Light / Dark</h6>
                <button
                    type="button"
                    role="switch"
                    aria-checked={isDark}
                    aria-labelledby="dark-mode-label"
                    className={`toggle border-0 ${isDark ? 'active' : ''}`}
                    onClick={toggleTheme}
                />
                </div>
                <a
                    className='w-100 mt-4 rounded py-2 view text-primary-emphasis border border-dark d-block text-center link-underline link-underline-opacity-0'
                    href={DOCS_URL}
                    target='_blank'
                    rel='noreferrer'
                >
                    View documentation
                </a>
                <Link className='link-underline link-underline-opacity-0 text-black' href='https://github.com/themewagon/argon-dashboard-tailwind' target='_blank' rel='noreferrer'>
                    <div className='text-center mt-3 '>
                    <span className='bg-white py-1 px-2 me-1'><Star/>star</span>
                    <span className='bg-white py-1 px-2'>1</span>
                </div>
                </Link>
                <div className='text-center mt-3 text-primary-emphasis fw-semibold'>Thank You for sharing!</div>
                <div className='text-center mt-3'>
                    <span ><button className='dark-blue rounded px-3 py-2 text-white border border-0 me-2'>Tweet</button></span>
                    <span ><button className='dark-blue rounded px-3 py-2 text-white border border-0'>Share</button></span>
                </div>
        </div>
    )}
    </div>

);
}
