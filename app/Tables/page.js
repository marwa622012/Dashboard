"use client";
import './Table.css';
import Sidebar from '@/components/Sidebar/Sidebar';
import Navbar from '@/components/Navbar/Navbar';
import Sideright from '@/components/SideRightbar/Sideright';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';
import Link from 'next/link';
import Image from 'next/image';
import { authors } from './authors';

export default function Table() {
    return(
        <div>
            <div>
                <SetPageTitle title="Tables" />
                <div className="base1"></div>
                <div className="base2"></div>
                <Sidebar />
                <Navbar />
                <Sideright />
                <div className="mt-5 shadow table1 rounded-4 position-absolute">
                    <h5 className="ms-4 pt-4">Authors table</h5>
                <div className="card-body ms-1">
            <table className="table mb-0">
            <thead className="text-muted">
                <tr className='opacity-50'>
                <th scope="col">Author</th>
                <th scope="col">Function</th>
                <th scope="col">Status</th>
                <th scope="col">Employed</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
                </tr>
            </thead>
            <tbody>
                {authors.map((author) => (
                    <tr key={author.id}>
                        <td>
                            <div className="d-flex align-items-center gap-2 ">
                                <Image
                                    src={author.avatar}
                                    alt={author.name}
                                    className="rounded"
                                    width={40}
                                    height={40}
                                />
                                <div>
                                    <div className="fw-semibold">{author.name}</div>
                                    <div className="text-muted small opacity-75">{author.email}</div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div className="fw-semibold opacity-75">{author.role}</div>
                            <div className="text-muted small opacity-75">{author.team}</div>
                        </td>
                        <td>
                            <span className={`badge opacity-75 ${author.status === 'ONLINE' ? 'bg-success' : 'bg-secondary'}`}>
                                {author.status}
                            </span>
                        </td>
                        <td className='opacity-75 small'>{author.employed}</td>
                        <td>
                            <Link href={`/Tables/Details?id=${author.id}`} className="btn btn-sm opacity-75">Edit</Link>
                        </td>
                    </tr>
                ))}
            </tbody>
            </table>
        </div>
    </div>
    </div>
        </div>
    )
}
