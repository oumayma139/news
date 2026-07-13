
import { Itim, Merriweather } from "next/font/google";
import "./globals.css";
import NavBar from "./components/Navbar";
import Footer from "./components/Footer";

const itim = Itim({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-itim",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
});

export const metadata = {
  title: " Actualités du développement Web, IA et nouvelles technologies",
  description:  "TechNews est un site d'actualités consacré au développement Web et à l'intelligence artificielle",
};


export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${itim.variable} ${merriweather.variable}`}
    >
      <body><NavBar/>
        {children} <Footer/>
        </body>
    </html>
  );
}