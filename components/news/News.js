import { HeartHandshake, IdCard, ShoppingCart, Wallet } from 'lucide-react'
import './News.css'
export default function News() {
    return(
        <div className='news d-flex'>
            <div className='new-div rounded-4 p-3  me-4'>
                <div className='d-flex justify-content-between '>
                    <div>
                        <h6 className='text-secondary'>TODAY'S MONEY</h6>
                        <h6 className='fw-bold fs-5'>$53,000</h6>
                    </div>
                    <div className='wallet rounded-circle'><Wallet /></div>
                </div>
            <div className='text-secondary fw-semibold'><span className='text-success'>+55% </span>since yesterday</div>
            </div>
            <div className='new-div rounded-4 p-3 me-4'>
                <div className='d-flex justify-content-between '>
                    <div>
                        <h6 className='text-secondary'>TODAY'S USERS</h6>
                        <h6 className='fw-bold fs-5'>2,300</h6>
                    </div>
                    <div className='heart rounded-circle'><HeartHandshake /></div>
                </div>
                <div className='text-secondary fw-semibold'><span className='text-success'>+3% </span>since Last Week</div>
            </div>
            <div className='new-div rounded-4 p-3 me-4'>
                <div className='d-flex justify-content-between '>
                    <div>
                        <h6 className='text-secondary'>NEW CLIENTS</h6>
                        <h6 className='fw-bold fs-5'>+3,462</h6>
                    </div>
                    <div className='card rounded-circle'><IdCard /></div>
                </div>
                <div className='text-secondary fw-semibold'><span className='text-danger'>-2% </span>since Last quarter</div>
            </div>
            <div className='new-div rounded-4 p-3 me-4'>
                <div className='d-flex justify-content-between '>
                    <div>
                        <h6 className='text-secondary'>SALES</h6>
                        <h6 className='fw-bold fs-5'>$103,430</h6>
                    </div>
                    <div className='cart rounded-circle'><ShoppingCart /></div>
                </div>
                <div className='text-secondary fw-semibold'><span className='text-success'>+5% </span>Than Last month</div>
            </div>
        </div>
    )
}