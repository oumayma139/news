import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primaire text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Texte */}
        <p className="font-[var(--font-corps)]">
          Saad Oumayma - TechNews © 2026
        </p>

        {/* Liens */}
        <div className="flex gap-6">
          <Link href="/" className="hover:text-secondaire">
            Accueil
          </Link>

          <Link href="/catalogue" className="hover:text-secondaire">
            Catalogue
          </Link>

          <Link href="/abonnement" className="hover:text-secondaire">
            Abonnement
          </Link>

          <Link href="/contact" className="hover:text-secondaire">
            Contact
          </Link>
        </div>

        {/* Bouton */}
        <Link
          href="/contact"
          className="bg-secondaire text-white px-4 py-2 rounded-lg hover:opacity-90"
        >
          Contactez-nous
        </Link>
      </div>
    </footer>
  );
}