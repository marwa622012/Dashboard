// "use client";
// import { Box, CalendarDays, CreditCard, Earth, Menu, NotebookPen, NotebookText, TvMinimal, UserPen } from 'lucide-react'
// import './Sidebar.css'
// import Link from 'next/link'
// import { usePathname } from 'next/navigation';
// import { useTheme } from '../Context/Themeprovider';
// import { useState } from 'react';

// export default function Sidebar(){
//     const PathnameContext = usePathname();
//     const [showSidebar, setShowSidebar] = useState(false);

//     const { theme } = useTheme();

//     return(
        
//         <div>
//             <div className="d-md-none p-3">
//                 <button className="btn " onClick={() => setShowSidebar(true)}>
//                     <Menu size={24}/>
//                 </button>
//                 <div className="d-md-none text-end p-2">
//                     <button className="btn btn-xl" onClick={() => setShowSidebar(false)}>✖</button>
//                 </div>
//             </div>
//             <div  className={`side position-fixed top-0 start-0 h-100 shadow rounded-end-5 z-3 
//                 ${theme === 'dark' ? 'bg-dark text-white' : 'bg-white text-dark'} 
//                 ${showSidebar ? 'd-block' : 'd-none'} d-xl-block`}>
//             <div >
//                 <div className='side-container'>
//                 <div className='text-center my-4'>
//             <span><img className='side-logo' src='/images/images/logo-ct-dark.png' alt='logo'/></span>
//             <span className='fs-6'>Argon Dashboard 2</span>
//             </div>
//             <hr className='mx-4'/>
//             <ul className='list-unstyled ms-4 ps-3'>
//             <Link className={`link-underline link-underline-opacity-0 text-secondary ${PathnameContext === '/Dashboard' ? 'fw-bold text-dark' : ''}`} href='/Dashboard'><li className='my-4'> <TvMinimal  color=" rgba(94,114,228)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Dashboard</li></Link>
//             <Link className={`link-underline link-underline-opacity-0 text-secondary  ${PathnameContext === '/Tables' ? 'fw-bold text-dark' : ''}`}  href='/Tables'><li className='mb-4'><CalendarDays color="rgb(251 99 64)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Tables</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Billing'><li className='mb-4'><CreditCard color="rgb(45 206 137)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Billing</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Virtual Reality'><li className='mb-4'><Box color="rgb(17 205 239)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Virtual Reality</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='/RTL'><li className='mb-4'><Earth color="rgb(245 54 92)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>RTL</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='#'><li className='text-secondary mb-4'>ACCOUNT PAGES</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='/profile'><li className='mb-4'><UserPen color="black" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Profile</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Signin'><li className='mb-4'><NotebookText color="rgb(251 99 64)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Sign in</li></Link>
//             <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Signup'><li className='mb-4'><NotebookPen color="rgb(17 205 239)" size={20}  strokeWidth='1.5' absoluteStrokeWidth='false' className='me-2'/>Sign up</li></Link>
//             </ul>
//             </div>
//             </div>
//         </div>
//         </div>
//     )
// }
"use client";
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '../Context/Themeprovider';
import {Box, CalendarDays, CreditCard, Earth, Menu,NotebookPen, NotebookText, TvMinimal, UserPen} from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
const pathname = usePathname();
const [showSidebar, setShowSidebar] = useState(false);
const { theme } = useTheme();

return (
    <>
    <button className="sidebar-toggle-btn " onClick={() => setShowSidebar(true)}>
        <Menu size={24} />
    </button>
    <div
        className={`side ${theme === 'dark' ? 'bg-dark text-white' : 'bg-white text-dark'} ${showSidebar ? 'show' : ''}`}
    >
        <div className="sidebar-close-btn">
            <button className="btn btn-sm" onClick={() => setShowSidebar(false)}>✖</button>
        </div>

        <div className="side-container">
            <div className="text-center my-4">
            <span>
                <img className="side-logo" src="/images/images/logo-ct-dark.png" alt="logo" />
            </span>
            <span className="fs-6">Argon Dashboard 2</span>
        </div>
        <hr className="mx-4" />
        <ul className="list-unstyled ms-4 ps-3">
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Dashboard'><li className={`my-4 ${pathname === '/Dashboard' ? 'fw-bold text-dark' : 'text-secondary'}`}><TvMinimal color="rgba(94,114,228)" size={20} className="me-2" />Dashboard</li></Link>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Tables'><li className={`mb-4 ${pathname === '/Tables' ? 'fw-bold text-dark' : 'text-secondary'}`}><CalendarDays color="rgb(251 99 64)" size={20} className="me-2" />Tables</li></Link>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Billing'><li className="mb-4 text-secondary "><CreditCard color="rgb(45 206 137)" size={20} className="me-2" />Billing</li></Link>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Virtual Reality'><li className="mb-4 text-secondary "><Box color="rgb(17 205 239)" size={20} className="me-2" />Virtual Reality</li></Link>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/RTL'><li className="mb-4 text-secondary "><Earth color="rgb(245 54 92)" size={20} className="me-2" />RTL</li></Link>
            <li className="text-secondary mb-4 ">ACCOUNT PAGES</li>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/profile'><li className="mb-4 text-secondary "><UserPen color="black" size={20} className="me-2" />Profile</li></Link>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Signin'><li className="mb-4 text-secondary "><NotebookText color="rgb(251 99 64)" size={20} className="me-2" />Sign in</li></Link>
            <Link className='link-underline link-underline-opacity-0 text-secondary' href='/Signup'><li className="mb-4 text-secondary "><NotebookPen color="rgb(17 205 239)" size={20} className="me-2" />Sign up</li></Link>
        </ul>
        </div>
    </div>
    </>
);
}
