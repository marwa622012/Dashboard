import Link from 'next/link';
import '../Table.css';
import Sidebar from '@/components/Sidebar/Sidebar';
import Navbar from '@/components/Navbar/Navbar';
import Sideright from '@/components/SideRightbar/Sideright';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';
import { authors } from '../authors';

const contactFields = [
    { id: 'city', label: 'City', type: 'text', placeholder: 'New York' },
    { id: 'country', label: 'Country', type: 'text', placeholder: 'United States' },
    { id: 'postal-code', label: 'Postal code', type: 'text', placeholder: '10001' },
];

export default async function Details({ searchParams }) {
    const { id } = await searchParams;
    const author = authors.find((item) => item.id === id) ?? authors[0];

    return (
        <div>
            <SetPageTitle title="Author details" />
            <div className="base1"></div>
            <div className="base2"></div>
            <Sidebar />
            <Navbar />
            <Sideright />
            <div className="details-card rounded-4 shadow position-absolute">
                <div className="d-flex justify-content-between align-items-center mx-4 mt-4">
                    <h5 className="mb-0">{author.name}</h5>
                    <Link href="/Tables" className="link-underline link-underline-opacity-0 text-secondary small">
                        Back to the table
                    </Link>
                </div>
                <form className="mx-4 mt-3">
                    <h6 className="opacity-75 fw-normal my-4">User Information</h6>
                    <div className="row">
                        <div className="col-12 col-md-6 mb-3">
                            <label htmlFor="author-name">Full name</label><br/>
                            <input id="author-name" className="rounded w-100 border p-2 border-secondary mt-2" type="text" defaultValue={author.name} />
                        </div>
                        <div className="col-12 col-md-6 mb-3">
                            <label htmlFor="author-email">Email address</label><br/>
                            <input id="author-email" className="rounded w-100 border p-2 border-secondary mt-2" type="email" defaultValue={author.email} />
                        </div>
                        <div className="col-12 col-md-6 mb-3">
                            <label htmlFor="author-role">Function</label><br/>
                            <input id="author-role" className="rounded w-100 border p-2 border-secondary mt-2" type="text" defaultValue={author.role} />
                        </div>
                        <div className="col-12 col-md-6 mb-3">
                            <label htmlFor="author-team">Team</label><br/>
                            <input id="author-team" className="rounded w-100 border p-2 border-secondary mt-2" type="text" defaultValue={author.team} />
                        </div>
                    </div>
                    <h6 className="opacity-75 fw-normal my-4">Contact Information</h6>
                    <div className="row">
                        {contactFields.map((field) => (
                            <div className="col-12 col-md-4 mb-3" key={field.id}>
                                <label htmlFor={field.id}>{field.label}</label><br/>
                                <input id={field.id} className="rounded w-100 border p-2 border-secondary mt-2" type={field.type} placeholder={field.placeholder} />
                            </div>
                        ))}
                    </div>
                    <button className="border-0 mt-2 bg-success text-white bg-gradient rounded-3 px-5 py-2 " type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
}
