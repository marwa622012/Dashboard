import { BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import './ProfileData.css';

export default function ProfileData(){
    return(
        <div className='ProfileData rounded-4'>
            <Image className='prof-img rounded-top' src='/images/images/bg-profile.jpg' width={600} height={400} alt='' aria-hidden='true'/>
            <Image  className='rounded-circle prof-img-2' src='/images/images/team-2.jpg' width={120} height={120} alt='Mark Davis'/>
            <div className='d-flex justify-content-between mx-5 flex-lg-nowrap flex-wrap mt-5 p-4'>
                <button className='rounded-2 border-0 px-4 py-2 bg-info text-white mb-lg-0 mb-3'>Connect</button>
                <button className='rounded-2 border-0 px-4 py-2 text-white' style={{background:"rgb(52 71 103"}}>Message</button>
            </div>
            <div className=' d-flex justify-content-center text-center ms-5 text-primary-emphasis'>
                <p className='me-4 fw-bold opacity-75 fs-5'>22<span className='fw-light fs-6'><br/>Friends</span></p>
                <p className='me-4 fw-bold opacity-75 fs-5'>10<span className='fw-light fs-6'><br/>Photos</span></p>
                <p className='me-4 fw-bold opacity-75 fs-5'>89<span className='fw-light fs-6'><br/>Comments</span></p>
            </div>
            <h4 className='text-center text-primary-emphasis'>Mark Davis <span className='fw-light'>, 35</span></h4>
            <h6 className='text-center text-primary-emphasis'> <MapPin size={20}/>Bucharest, Romania</h6>
            <h6 className='text-center mt-4 text-primary-emphasis'><BriefcaseBusiness/> Solution Manager - Creative Tim Officer</h6>
            <h6 className='opacity-75 text-center text-primary-emphasis'><GraduationCap />University of Computer Science</h6>
        </div>
    )
}
