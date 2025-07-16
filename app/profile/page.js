"use client";
import Sidebar from '@/components/Sidebar/Sidebar';
import './profile.css';
import Sideright from '@/components/SideRightbar/Sideright';
import Navbar from '@/components/Navbar/Navbar';
import { usePageTitle } from '@/components/Context/ThemeContext';
import { useEffect } from 'react';
import { Box, Mail, Settings } from 'lucide-react';
import Editprofile from '@/components/Editprofile/Editprifile';
import ProfileData from '@/components/ProfileData/ProfileData';
export default function Profile() {
    const { setPageTitle } = usePageTitle();
        
        useEffect(() => {
            setPageTitle("Profile");
        }, []);
        function moveHighlight(e) {
        const btn = e.currentTarget;
        const container = btn.parentElement;
        const highlight = container.querySelector('.highlight');
        const { offsetLeft, offsetWidth } = btn;
        highlight.style.left = `${offsetLeft}px`;
        highlight.style.width = `${offsetWidth}px`;
}
    return (
        <div>
            <div className="profile-base">
            <div className='profile-img position-relative'></div>
            <div className='position-absolute profile-shadow'></div>
            <Navbar />
            <Sidebar  />
            <Sideright />
            <div className='public rounded-4 d-flex flex-wrap flex-md-nowrap justify-content-between align-items-center'>
                <div className='d-flex align-items-center'>
                    <div><img className='rounded-4 team-1 m-3' src='/images/images/team-1.jpg'/></div>
                    <div className='mt-4 ms-3 pub-text'>
                        <h5>Sayo Kravits</h5>
                        <p>Public Relations</p>
                    </div>
                </div>
                <div className="switcher-container position-relative p-3 me-5">
                        <div className="highlight position-absolute rounded-4 p-2 bg-light"></div>
                        <button className=" btn ms-4 rounded-4" onClick={(e) => moveHighlight(e)}><Box />App</button>
                        <button className=" btn ms-4 rounded-4" onClick={(e) => moveHighlight(e)}><Mail />Message</button>
                        <button className=" btn ms-4 rounded-4" onClick={(e) => moveHighlight(e)}><Settings />Setting</button>
                    </div>
            </div>
            </div>
            <Editprofile />
            {/* <p className='terms'>© 2025, made with by <span className='fw-bold'>Creative Tim </span>for a better web.</p> */}
            {/* <p className='terms-2'>Distributed by ThemeWagon</p> */}
            <ProfileData />
        </div>
    );
}