import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import LampCord from "@/components/LampCord";
const f = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const metadata = { title: "Salamat Khan | Graphic Designer", description: "Portfolio of Salamat Khan, graphic designer." };
export default function RootLayout({ children }) {
  const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
  return (
    <html lang="en" className={f.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}<LampCord /></body>
    </html>
  );
}
