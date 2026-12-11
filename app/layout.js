import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
const f = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const metadata = { title: "Salamat Khan | Graphic Designer", description: "Portfolio of Salamat Khan, graphic designer." };
export default function RootLayout({ children }) {
  return (<html lang="en" className={f.variable}><body>{children}</body></html>);
}
