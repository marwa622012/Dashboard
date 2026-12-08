"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Signup.css';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';

const social = [
    { src: '/images/images/icons8-facebook-logo-48.png', label: 'Facebook' },
    { src: '/images/images/icons8-apple-50.png', label: 'Apple' },
    { src: '/images/images/icons8-google-48.png', label: 'Google' },
];

export default function Signup() {
    const [agreed, setAgreed] = useState(false);

    // There is no backend yet, so the form does not submit anywhere.
    function handleSubmit(event) {
        event.preventDefault();
    }

    return(
        <div className='signup'>
                <SetPageTitle title="Sign Up" />
                <div className='signup-img rounded-4 position-relative'>
        <div className='position-absolute signup-shadow'></div>
            <div className='position-absolute d-flex ms-3 pt-4  d-md-block'>
                <h6 className='text-white ms-5 ps-5 d-md-block d-none'>Argon Dashboard 2</h6>
                <ul className='list-unstyled d-flex list-signup'>
                    <li className='me-5'><Link className='link-underline link-underline-opacity-0 text-white' href="/Dashboard">Dashboard</Link></li>
                    <li className='me-5'><Link className='link-underline link-underline-opacity-0 text-white' href="/profile">Profile</Link></li>
                    <li className='me-5'><Link className='link-underline link-underline-opacity-0 text-white' href="/Signin">Sign in</Link></li>
                    <li className='me-5'><Link className='link-underline link-underline-opacity-0 text-white' href="/Signup">Sign up</Link></li>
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
                        {social.map(({ src, label }) => (
                            <Image key={label} className='me-lg-5 me-4 border p-3 rounded' src={src} width={48} height={48} alt={`Sign up with ${label}`} />
                        ))}
                    </div>
                    <p className='text-center py-3'>or</p>
                    <form onSubmit={handleSubmit} noValidate>
                        <label className="visually-hidden" htmlFor="signup-name">Name</label>
                        <input id="signup-name" name="name" className=' rounded mb-3  border border-secondary input-signup  mx-4 opacity-75 p-2' type='text' placeholder='Name'/><br/>
                        <label className="visually-hidden" htmlFor="signup-email">Email</label>
                        <input id="signup-email" name="email" autoComplete="email" className=' rounded mb-3  border border-secondary input-signup mx-4 opacity-75  p-2' type='email' placeholder='Email'/><br/>
                        <label className="visually-hidden" htmlFor="signup-password">Password</label>
                        <input id="signup-password" name="password" autoComplete="new-password" className=' rounded mb-3  border border-secondary input-signup mx-4 opacity-75  p-2' type='password' placeholder='Password'/>
                        <div className='ms-4'>
                            <input
                                id="signup-terms"
                                type="checkbox"
                                className="form-check-input me-2"
                                checked={agreed}
                                onChange={(event) => setAgreed(event.target.checked)}
                            />
                            <label htmlFor="signup-terms">I agree the <span className='fw-bold'>Terms and Conditions</span></label>
                        </div>
                        <button type='submit' className=' ms-4 fw-semibold text-white my-3 rounded bg-dark input-signup'>Sign up</button>
                    </form>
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
        </div>
    )
}
