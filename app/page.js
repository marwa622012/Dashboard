import Image from "next/image";
import styles from "./page.module.css";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/Navbar";
import Sideright from "@/components/SideRightbar/Sideright";
import News from "@/components/news/News";
import SalesOverviewChart from "@/components/chart/Chart";
import Start from "@/components/started/Start";

export default function Home() {
  return (
    <div className="">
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
