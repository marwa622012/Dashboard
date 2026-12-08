'use client';
import SetPageTitle from '@/components/SetPageTitle/SetPageTitle';
import Sidebar from '@/components/Sidebar/Sidebar';
import Navbar from '@/components/Navbar/Navbar';
import Sideright from '@/components/SideRightbar/Sideright';
import News from '@/components/news/News';
import SalesOverviewChart from '@/components/chart/Chart';
import Start from '@/components/started/Start';

// The dashboard body. Both "/" and "/Dashboard" render this component, so the
// markup lives in one place instead of being copied into two route files.
export default function DashboardHome() {
    return (
        <div className="m-0 p-0">
            <SetPageTitle title="Dashboard" />
            <div className="base1"></div>
            <div className="base2"></div>
            <Sidebar />
            <Navbar />
            <Sideright />
            <News />
            <SalesOverviewChart />
            <Start />
        </div>
    );
}
