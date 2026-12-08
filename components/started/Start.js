import Image from 'next/image';
import { Clapperboard } from 'lucide-react'
import './Start.css'

export default function Start() {
    return(
        <div>
            <Image className='start rounded-4' src='/images/images/carousel-1.jpg' width={800} height={800} alt='' aria-hidden='true'/>
            <div className='start-text  position-absolute bottom-0 end-0 mt-5 pt-3 me-5 pe-5  text-white'>
                <div className='mb-1'><Clapperboard /></div>
                <h5 className=''>Get started with Argon</h5>
                <p className=''>There’s nothing I really wanted to do in life that I<br/> wasn’t able to get good at.</p>
            </div>
        </div>
    )
}
