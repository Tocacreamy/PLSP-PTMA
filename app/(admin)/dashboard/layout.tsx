import React, { ReactNode } from "react";
import { Poppins } from "next/font/google";
import Link from "next/link";
import "../../globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PLTS_PTMA",
  description: "Lembaga Sertifikasi",
};

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const AdminLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className={`${poppins.variable}`}>
        <header>
          <nav className="flex gap-2 flex-col bg-blue-900 w-100 h-25">
            <Link href={"/dashboard/uploads"} className="hover:bg-blue-700">
              UploadPage
            </Link>
            <Link href={"/dashboard"} className="hover:bg-blue-700">
              Back
            </Link>
            <Link href={"/"} className="hover:bg-blue-700">
              Landing
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
};

export default AdminLayout;
