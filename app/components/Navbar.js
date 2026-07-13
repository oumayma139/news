import Link from "next/link";
import { Newspaper } from "lucide-react";

export default function NavBar() {
  return (
    <nav className="bg-primaire text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo + Nom du site */}
        <div className="flex items-center gap-2">
          <Newspaper size={30} className="text-secondaire" />
          <h1 className="font-[var(--font-titre)] text-2xl">
            TechNews
          </h1>
        </div>

        {/* Menu */}
        <ul className="flex gap-6 font-[var(--font-titre)]">
          <li>
            <Link href="/" className="hover:text-secondaire">
              Accueil
            </Link>
          </li>
          <li>
            <Link href="/news" className="hover:text-secondaire">
              Catalogue
            </Link>
          </li>
          <li>
            <Link href="/abonnement" className="hover:text-secondaire">
              Abonnement
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-secondaire">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}