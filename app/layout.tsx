import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { getProfile } from "./lib/auth";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hearth & Herb | Recipe Book",
  description: "A curated collection of home-cooked recipes.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
    const profile = await getProfile();

    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
        <body className="flex min-h-full flex-col font-sans">
        <Navbar user={profile ? { displayName: profile.displayName } : null} />
        <div className="flex-1">{children}</div>
        <Footer />
        </body>
        </html>
    );
}