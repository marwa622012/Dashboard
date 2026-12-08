"use client";
import { useState } from 'react';
import Image from 'next/image';
import Sidebar from '@/components/Sidebar/Sidebar';
import './profile.css';
import Sideright from '@/components/SideRightbar/Sideright';
import Navbar from '@/components/Navbar/Navbar';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';
import { Box, Mail, Settings } from 'lucide-react';
import EditProfile from '@/components/Editprofile/EditProfile';
import ProfileData from '@/components/ProfileData/ProfileData';

const tabs = [
    { label: 'App', icon: Box },
    { label: 'Message', icon: Mail },
    { label: 'Setting', icon: Settings },
];

export default function Profile() {
    const [activeTab, setActiveTab] = useState(null);

    function moveHighlight(event, index) {
        const btn = event.currentTarget;
        const container = btn.parentElement;
        const highlight = container.querySelector('.highlight');
        const { offsetLeft, offsetWidth } = btn;
        highlight.style.left = `${offsetLeft}px`;
        highlight.style.width = `${offsetWidth}px`;
        highlight.style.opacity = '1';
        setActiveTab(index);
    }

    return (
        <div>
            <div className="profile-base">
            <SetPageTitle title="Profile" />
            <div className='profile-img position-relative'></div>
            <div className='position-absolute profile-shadow'></div>
            <Navbar />
            <Sidebar  />
            <Sideright />
            <div className='public rounded-4 d-flex flex-wrap flex-md-nowrap justify-content-between align-items-center'>
                <div className='d-flex align-items-center'>
                    <div><Image className='rounded-4 team-1 m-3' src='/images/images/team-2.jpg' width={80} height={80} alt='Mark Davis'/></div>
                    <div className='mt-4 ms-3 pub-text'>
                        <h5>Mark Davis</h5>
                        <p>Solution Manager</p>
                    </div>
                </div>
                <div className="switcher-container position-relative p-3 me-5">
                        <div className="highlight position-absolute rounded-4 p-2 bg-light"></div>
                        {tabs.map(({ label, icon: Icon }, index) => (
                            <button
                                key={label}
                                className=" btn ms-4 rounded-4"
                                aria-pressed={activeTab === index}
                                onClick={(event) => moveHighlight(event, index)}
                            >
                                <Icon />{label}
                            </button>
                        ))}
                    </div>
            </div>
            </div>
            <EditProfile />
            <ProfileData />
        </div>
    );
}
