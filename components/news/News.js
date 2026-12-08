import { HeartHandshake, IdCard, ShoppingCart, Wallet } from 'lucide-react'
import './News.css'

const stats = [
    { label: "TODAY'S MONEY", value: '$53,000', change: '+55%', changeTone: 'text-success', note: 'since yesterday', icon: Wallet, iconClass: 'wallet' },
    { label: "TODAY'S USERS", value: '2,300', change: '+3%', changeTone: 'text-success', note: 'since Last Week', icon: HeartHandshake, iconClass: 'heart' },
    { label: 'NEW CLIENTS', value: '+3,462', change: '-2%', changeTone: 'text-danger', note: 'since Last quarter', icon: IdCard, iconClass: 'news-card' },
    { label: 'SALES', value: '$103,430', change: '+5%', changeTone: 'text-success', note: 'Than Last month', icon: ShoppingCart, iconClass: 'cart' },
];

export default function News() {
    return(
        <div className='news d-flex'>
            {stats.map(({ label, value, change, changeTone, note, icon: Icon, iconClass }) => (
                <div className='new-div rounded-4 p-3 me-4' key={label}>
                    <div className='d-flex justify-content-between '>
                        <div>
                            <h6 className='text-secondary'>{label}</h6>
                            <h6 className='fw-bold fs-5'>{value}</h6>
                        </div>
                        <div className={`${iconClass} rounded-circle`}><Icon /></div>
                    </div>
                    <div className='text-secondary fw-semibold'><span className={changeTone}>{change} </span>{note}</div>
                </div>
            ))}
        </div>
    )
}
