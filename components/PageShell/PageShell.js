'use client';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';
import Sidebar from '@/components/Sidebar/Sidebar';
import Navbar from '@/components/Navbar/Navbar';
import Sideright from '@/components/SideRightbar/Sideright';
import './PageShell.css';

// Shared shell for the simple inner pages: same background bands, sidebar and
// navbar as the dashboard, with one white card for the page content.
export default function PageShell({ title, children }) {
    return (
        <div>
            <SetPageTitle title={title} />
            <div className="base1"></div>
            <div className="base2"></div>
            <Sidebar />
            <Navbar />
            <Sideright />
            <main className="page-shell-card rounded-4 shadow">{children}</main>
        </div>
    );
}
