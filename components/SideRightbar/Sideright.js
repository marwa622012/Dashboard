'use client';
import { useState } from 'react';
import './Sideright.css';
import { useTheme } from '../Context/Themeprovider';
import { Star } from 'lucide-react';
import Link from 'next/link';
import { useNavContext } from '../Context/NavContext';
import { useDarkContext } from '../Context/DarkContext';

export default function Sideright() {
const [isOpen, setIsOpen] = useState(false);
const [isSidebarOpen, setSidebarOpen] = useState(false);
const { setDark, setLight, theme } = useTheme();
const [active, setActive] = useState(false);
const [active1, setActive1] = useState(false);
const { background,setbackground } = useNavContext();
const { darkMode, toggleTheme } = useDarkContext(); 

const handleToggle = () => {
    setbackground(!background);
};
const handleClick = () => {
setActive(!active);     
handleToggle();         
};
const handleToggle2 = () => {
    const newActive = !active1;
    setActive1(newActive);
    
    if (newActive !== darkMode) {
    toggleTheme();
    }
};
return (
    <div
    className=""
        // tabIndex={0}
        // onBlur={() => setIsOpen(false)}
    // onBlur={() => setTimeout(() => setSidebarOpen(false), 1000)}
    onBlur={(e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
    setTimeout(() => setSidebarOpen(false), 1000);
}
}}

    >
    <button
        onClick={() => setIsOpen(!isOpen)}
        className="sideright-button"
    >
    </button>

    {isOpen && (
        <div className="sideright rounded ps-5 pe-3 py-4 shadow">
            <h4>Argon Configurator</h4>
            <h6 className='opacity-50'>See our dashboard options.</h6>
            <hr/>
            <h6 className='mt-4'>Sidebar Colors</h6>
            <div className='test test1 rounded-circle d-inline-block me-3 '></div>
            <div className='test test2 rounded-circle d-inline-block me-3'></div>
            <div className='test test3 rounded-circle d-inline-block me-3 '></div>
            <div className='test test4 rounded-circle d-inline-block me-3'></div>
            <div className='test test5 rounded-circle d-inline-block me-3'></div>
            <div className='test test6 rounded-circle d-inline-block me-3'></div>
            <h6 className='mt-5'>Sidenav Type</h6>
            <h6 className='opacity-50'>Choose between 2 different sidenav types.</h6>
            <div>
                <div className='d-inline-block me-2'><button className={` test8 border border-0 px-4 py-2 text-white rounded-3 ${ theme === 'light' ? 'bg-light text-dark border border-1' : 'bg-transparent text-secondary border-0'}`}
            onClick={setLight}>White</button></div>
                <div className='d-inline-block rounded-5 border-0 '><button  className={ `test7 border border-0 px-4 py-2 rounded-3  ${  theme === 'dark' ? 'bg-black text-light' : 'bg-transparent text-darkpurple border-0'}`}
                    onClick={setDark} >  Dark</button></div>
            </div>
            <div className='d-flex justify-content-between mt-4'>
                <h6>Navbar Fixed</h6>
                <div className={`toggle ${active ? "active" : ""}`}
                        onClick={handleClick} ></div>
                </div>
            <hr/>
            <div className='d-flex justify-content-between mt-3'>
                <h6>Light / Dark</h6>
                <div
                        className={`toggle ${active1 ? "active" : ""}`}
                        onClick={ handleToggle2 }
                    ></div>
                </div>
                <button className='w-100 mt-4 rounded py-2 view text-primary-emphasis border border-dark'>View documentation</button>
                <Link className='link-underline link-underline-opacity-0 text-black' href=' https://github.com/themewagon/argon-dashboard-tailwind.git '>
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

