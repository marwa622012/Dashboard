"use client";
import './Table.css';
import {  usePageTitle } from "@/components/Context/ThemeContext";
import Sidebar from '@/components/Sidebar/Sidebar';
import Navbar from '@/components/Navbar/Navbar';
import Sideright from '@/components/SideRightbar/Sideright';
import { useEffect } from 'react';
import Link from 'next/link';
export default function Table() {
    const { setPageTitle } = usePageTitle();
    
    useEffect(() => {
        setPageTitle("Tables");
    }, []);
    return(
        <div>
            <div>
                <div className="base1"></div>
                <div className="base2"></div>
                <Sidebar />
                <Navbar />
                <Sideright />
                
                <div className="card shadow table1 rounded-4 position-absolute">
                    <h5 className="ms-4 pt-4">Authors table</h5>
                <div className="card-body ms-1">
            <table className="table mb-0">
            <thead className="text-muted">
                <tr className='opacity-50'>
                <th>Author</th>
                <th>Function</th>
                <th>Status</th>
                <th>Employed</th>
                <th></th>
                </tr>
            </thead>
            <tbody>
                <tr>
                <td>
                    <div className="d-flex align-items-center gap-2 ">
                    <img
                    src="/images/images/team-2.jpg"
                    alt="John Michael"
                    className="rounded"
                    width="40"
                    height="40"
                    />
                    <div>
                    <div className="fw-semibold">John Michael</div>
                    <div className="text-muted small opacity-75">john@creative-tim.com</div>
                    </div>
                    </div>
                </td>
                <td>
                <div className="fw-semibold opacity-75">Manager</div>
                <div className="text-muted small opacity-75">Organization</div>
                </td>
                <td>
                    <span className="badge bg-success opacity-75">ONLINE</span>
                </td>
                <td className='opacity-75 small'>23/04/18</td>
                <td>
                    <Link href='/Tables/Details'><button className="btn btn-sm  opacity-75">Edit</button></Link>
                </td>
                </tr>

                <tr>
                <td>
                    <div className="d-flex align-items-center gap-2">
                    <img
                    src="/images/images/team-3.jpg"
                    alt="Alexa Liras"
                    className="rounded"
                    width="40"
                    height="40"
                    />
                    <div>
                    <div className="fw-semibold opacity-75">Alexa Liras</div>
                    <div className="text-muted small opacity-75">alexa@creative-tim.com</div>
                    </div>
                </div>
                </td>
                <td>
                <div className="fw-semibold opacity-75">Programator</div>
                <div className="text-muted small opacity-75">Developer</div>
                </td>
                <td>
                    <span className="badge bg-secondary opacity-75">OFFLINE</span>
                </td>
                <td className=' opacity-75 small'>11/01/19</td>
                <td>
                    <Link href='/Tables/Details'><button className="btn btn-sm  opacity-75">Edit</button></Link>
                </td>
                </tr>
                <tr>
                <td>
                    <div className="d-flex align-items-center gap-2">
                    <img
                    src="/images/images/team-4.jpg"
                    alt="Alexa Liras"
                    className="rounded"
                    width="40"
                    height="40"
                    />
                    <div>
                    <div className="fw-semibold opacity-75">Laurent Perrier</div>
                    <div className="text-muted small opacity-75">laurent@creative-tim.com</div>
                    </div>
                </div>
                </td>
                <td>
                <div className="fw-semibold opacity-75">Executive</div>
                <div className="text-muted small opacity-75">Projects</div>
                </td>
                <td>
                    <span className="badge bg-success opacity-75">OFFLINE</span>
                </td>
                <td className='opacity-75 small'>19/09/17</td>
                <td>
                    <Link href='/Tables/Details'><button className="btn btn-sm  opacity-75">Edit</button></Link>
                </td>
                </tr>
                <tr>
                <td>
                    <div className="d-flex align-items-center gap-2">
                    <img
                    src="/images/images/team-2.jpg"
                    alt="Alexa Liras"
                    className="rounded"
                    width="40"
                    height="40"
                    />
                    <div>
                    <div className="fw-semibold opacity-75">Laurent Perrier</div>
                    <div className="text-muted small opacity-75">laurent@creative-tim.com</div>
                    </div>
                </div>
                </td>
                <td>
                <div className="fw-semibold opacity-75">Executive</div>
                <div className="text-muted small opacity-75">Projects</div>
                </td>
                <td>
                    <span className="badge bg-success opacity-75">OFFLINE</span>
                </td>
                <td className='opacity-75 small'>19/09/17</td>
                <td>
                    <Link href='/Tables/Details'><button className="btn btn-sm  opacity-75">Edit</button></Link>
                </td>
                </tr>
                <tr>
                <td>
                    <div className="d-flex align-items-center gap-2">
                    <img
                    src="/images/images/team-3.jpg"
                    alt="Alexa Liras"
                    className="rounded"
                    width="40"
                    height="40"
                    />
                    <div>
                    <div className="fw-semibold opacity-75">Laurent Perrier</div>
                    <div className="text-muted small opacity-75">laurent@creative-tim.com</div>
                    </div>
                </div>
                </td>
                <td>
                <div className="fw-semibold opacity-75">Executive</div>
                <div className="text-muted small opacity-75">Projects</div>
                </td>
                <td>
                    <span className="badge bg-secondary opacity-75">OFFLINE</span>
                </td>
                <td className='opacity-75 small'>19/09/17</td>
                <td>
                    <Link href='/Tables/Details'><button className="btn btn-sm  opacity-75">Edit</button></Link>
                </td>
                </tr>
                <tr>
                <td >
                    <div className="d-flex align-items-center gap-2">
                    <img
                    src="/images/images/team-4.jpg"
                    alt="Alexa Liras"
                    className="rounded"
                    width="40"
                    height="40"
                    />
                    <div>
                    <div className="fw-semibold opacity-75">Laurent Perrier</div>
                    <div className="text-muted small opacity-75">laurent@creative-tim.com</div>
                    </div>
                </div>
                </td>
                <td>
                <div className="fw-semibold opacity-75">Executive</div>
                <div className="text-muted small opacity-75">Projects</div>
                </td>
                <td>
                    <span className="badge bg-secondary opacity-75">OFFLINE</span>
                </td>
                <td className='opacity-75 small'>19/09/17</td>
                <td>
                    <Link href='/Tables/Details'><button className="btn btn-sm  opacity-75">Edit</button></Link>
                </td>
                </tr>
            </tbody>
            </table>
        </div>
    </div>
    </div>
        </div>
    )
}