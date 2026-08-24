import type { Metadata } from "next";
import { Montserrat, Raleway } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--head", subsets: ["latin"] });
const raleway = Raleway({ variable: "--sans", subsets: ["latin"] });
export const metadata: Metadata = { title: "Garedine OS", description: "Personal operating system" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${montserrat.variable} ${raleway.variable}`}><body>{children}</body></html>;
}
