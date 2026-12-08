"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Signin.css';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';

export default function Signin() {
    const [remember, setRemember] = useState(false);

    // Bootstrap's navbar toggler needs its JS bundle on small screens.
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js');
    }, []);

    // There is no backend yet, so the form does not submit anywhere.
    function handleSubmit(event) {
        event.preventDefault();
    }

    return(
        <div>
            <SetPageTitle title="Sign In" />
            <div className={`position-absolute rounded-3 nav-sign d-flex align-items-center ps-5 ms-5`}>
                <nav className="navbar navbar-expand-lg ">
                    <div className="container-fluid">
                        <Link className="navbar-brand" href="/Dashboard">Argon Dashboard 2</Link>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav ms-5 ps-5">
                            <Link className="nav-link me-4" href="/Dashboard">Dashboard</Link>
                            <Link className="nav-link me-4" href="/profile">Profile</Link>
                            <Link className="nav-link me-4 active" aria-current="page" href="/Signin">Sign in</Link>
                            <Link className="nav-link me-4" href="/Signup">Sign up</Link>
                        </div>
                        </div>
                    </div>
                </nav>
            </div>
            <div className="d-flex row mx-0 signin ">
            <div className=" col-md-6 col-12 form" style={{paddingLeft: "10vw",paddingTop: "23vh"}}>
                <h4 className="fw-semibold">Sign In</h4>
                <p className="text-secondary">Enter your email and password to sign in</p>
                <form onSubmit={handleSubmit} noValidate>
                    <label className="visually-hidden" htmlFor="signin-email">Email</label>
                    <input id="signin-email" name="email" type="email" autoComplete="email" className="mb-3 rounded-2 border p-2 input-sign" placeholder="Email" /><br/>
                    <label className="visually-hidden" htmlFor="signin-password">Password</label>
                    <input id="signin-password" name="password" type="password" autoComplete="current-password" className="mb-3 rounded-2 border p-2 input-sign " placeholder="Password" /><br/>
                    <div className="mb-3">
                        <span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={remember}
                                aria-label="Remember me"
                                className={`toggle border-0 me-2 ${remember ? "active" : ""}`}
                                onClick={() => setRemember(!remember)}
                            />
                        </span>
                        <span className="mb-3 opacity-75">Remember me</span>
                    </div>
                    <button type="submit" className="w-50 mb-3 rounded-2 border p-2 btn-sign text-white">Sign in</button>
                </form>
                <div className='ms-5 ps-2'>
                    <span className='opacity-75'>Don&apos;t have an account?</span>
                    <span><Link className="link-underline link-underline-opacity-0 text-dark span-sign fw-semibold" href='/Signup'> Sign up</Link></span>
                </div>
            </div>
            <div className="page-container col-md-6 col-12 position-relative">
                <div className="glow-container">
                    <Image className='sign-img rounded-5' src="/images/images/signin-ill.jpg" width={800} height={1200} alt="" aria-hidden="true" priority />
                    <div className="overlay rounded-5"></div>
                    <div className="text-content position-absolute top-50 start-50 translate-middle text-center text-white">
                        <h2>&quot;Attention is the new currency&quot;</h2>
                        <p>The more effortless the writing looks, the more effort the writer actually put into the process.</p>
                    </div>
                </div>
            </div>
        </div>


        </div>
    )
}
