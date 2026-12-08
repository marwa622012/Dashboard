import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavProvider } from '../components/Context/NavContext';
import { PageTitleProvider } from "@/components/Context/PageTitleContext";
import { ThemeProvider } from "@/components/Context/ThemeProvider";
import { DarkProvider } from "@/components/Context/DarkContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Argon Dashboard 2",
  description: "An admin dashboard built with Next.js and Bootstrap 5: overview, tables, profile, sign in and sign up.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <DarkProvider >
        <ThemeProvider >
          <PageTitleProvider>
            <NavProvider>
              {children}
            </NavProvider>
          </PageTitleProvider>
        </ThemeProvider >
        </DarkProvider>
      </body>
    </html>
  );
}
