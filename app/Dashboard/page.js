
'use client';
import { useEffect } from "react";
import { PageTitleProvider, usePageTitle } from "@/components/Context/ThemeContext";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/Navbar";
import Sideright from "@/components/SideRightbar/Sideright";
import Start from "@/components/started/Start";
import SalesOverviewChart from "@/components/chart/Chart";
import News from "@/components/news/News";


export default function DashboardPage() {
const { setPageTitle } = usePageTitle();

useEffect(() => {
    setPageTitle("Dashboard");
}, []);

return <div className="m-0 p-0">
                <div className="base1"></div>
                <div className="base2"></div>
                <Sidebar />
                <Navbar />
                <Sideright />
                <News />
                <SalesOverviewChart />
                <Start />
    
</div>;
}
