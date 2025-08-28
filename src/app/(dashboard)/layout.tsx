import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import Menu from "@/components/Menu";
import Navbar from "@/app/(dashboard)/navbar/page";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "nextjs-school-management-system",
  description: "Next.js School Management System",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <div className="h-screen flex">
        {/* {left} */}
        <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] bg-white p-4 border-r border-gray-200">
          <Link href="/" className="block mb-8 flex items-center p-4">
            <Image 
              src="/logo.png" 
              alt="School Logo" 
              width={32} 
              height={32}
            />
            <span className="hidden md:block text-center text-sm font-semibold ml-2">
              School Name
            </span>
          </Link>
          <Menu/>
        </div>
        {/* {right} */}
        <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] overflow-scroll ">

          <Navbar />
          {children}
        </div>
      </div>
    </html>
  );
}
