import Link from 'next/link';
import './Signup.css';
import { Smartphone } from 'lucide-react';
export default function Signup() {
    return(
        <div className='signup'>
                <div className='signup-img rounded-4 position-relative'>
        <div className='position-absolute signup-shadow'></div>
            <div className='position-absolute d-flex ms-3 pt-4  d-md-block'>
                <h6 className='text-white ms-5 ps-5 d-md-block d-none'>Argon Dashboard 2</h6>
                <ul className='list-unstyled d-flex list-signup'>
                    <Link className='link-underline link-underline-opacity-0 text-white' href="/Dashboard" ><li className='me-5'>Dashboard</li></Link>
                    <Link  className='link-underline link-underline-opacity-0 text-white' href="/profile"><li className='me-5'>Profile</li></Link>
                    <Link  className='link-underline link-underline-opacity-0 text-white' href="/Signin"><li className='me-5'>Sign in</li></Link>
                    <Link  className='link-underline link-underline-opacity-0 text-white' href="Signup"><li className='me-5'>Sign up</li></Link>
                </ul>
            </div>
            <div className='text-center text-white position-absolute signup-parag start-50 translate-middle'>
                <h1 className='signup-text'>Welcome!</h1>
                <p className='fs-5'>Use these awesome forms to login or create new account in your<br/> project for free.</p>
            </div>
            <div>
                <div className='signup-form rounded-4'>
                    <h5 className='text-center py-4'>Register with</h5>
                    <div className=' icons d-flex '>
                        <img className='me-lg-5 me-4 border p-3 rounded' src='/images/images/icons8-facebook-logo-48.png'/>
                        <img className='me-lg-5 me-4 border p-3 rounded' src='/images/images/icons8-apple-50.png'/>
                        <img className='me-lg-5 me-4 border p-3 rounded' src='/images/images/icons8-google-48.png'/>
                    </div>
                    <p className='text-center py-3'>or</p>
                    <input className=' rounded mb-3  border border-secondary input-signup  mx-4 opacity-75 p-2' type='text' placeholder='Name'/><br/>
                    <input className=' rounded mb-3  border border-secondary input-signup mx-4 opacity-75  p-2' type='email' placeholder='Email'/><br/>
                    <input className=' rounded mb-3  border border-secondary input-signup mx-4 opacity-75  p-2' type='password' placeholder='Password'/>
                    <div className='ms-4'>
                        <span className='me-3' ><Smartphone color=" rgb(94 114 228) " size={24}/></span>
                        <span>I agree the </span>
                        <span className='fw-bold'>Terms and Conditions</span>
                    </div>
                    <Link  href='/Signup'><button className=' ms-4 fw-semibold text-white my-3 rounded bg-dark input-signup'>Sign up</button></Link>
                    <div>
                        <span className='ms-4 opacity-75'>Already have an account?</span>
                        <span><Link className="link-underline link-underline-opacity-0 text-dark span-sign fw-semibold" href='/Signin'> Sign in</Link></span>
                    </div>
                </div>
            </div>
        </div>
                <div className=' position-absolute  opacity-75 signup-footer d-none d-md-block' >
                    <span className='me-5'>Company </span>
                    <span className='me-5'>About Us </span>
                    <span className='me-5'>Team </span>
                    <span className='me-5'>Products </span>
                    <span className='me-5'>Blog </span>
                    <span className='me-5'>Pricing</span>
                </div>
                {/* <p className='signup-footer position-absolute mt-5 pt-5 opacity-75 d-none d-md-block'>Copyright © 2025 Argon Dashboard 2 by Creative Tim.Distributed by ThemeWagon</p> */}
        </div>
    )
}