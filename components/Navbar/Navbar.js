'use client';
import Link from 'next/link';
import './Navbar.css'
import { usePageTitle } from "@/components/Context/PageTitleContext";
import { useNavContext } from '../Context/NavContext';

export default function Navbar() {
const { pageTitle } = usePageTitle();
const { background } = useNavContext();

return (
    <div className={`d-flex justify-content-between navbarr rounded-4 pe-5 ps-3 py-3 me-5  ${background ? 'bg-lightblue' : 'bg-transparent'}`}>
        <div>
            <div className="">
                Pages / <span className="text-blue-500 font-bold">{ pageTitle }</span>
            </div>
            <div className='fw-bold'>{ pageTitle }</div>
        </div>
        <div className='navbar-actions'>
        <input className='rounded border-0 p-2' type='search' aria-label='Search' placeholder='Type here...' />
        <Link className='link-underline link-underline-opacity-0 ms-4 text-white' href='/Signin'>Sign In</Link>
        </div>
    </div>
);
}
