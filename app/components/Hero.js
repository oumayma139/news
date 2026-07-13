import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="h-[70vh] w-full bg-cover bg-center flex flex-col items-center justify-center text-center"
      style={{
        backgroundImage: "url('/news.jpg')",
      }}
    >
      <h1 className="font-[var(--font-titre)] text-5xl text-white mb-4">
        Bienvenue sur TechNews
      </h1>

      <p className="font-[var(--font-corps)] text-white text-lg mb-8">
        Retrouvez les dernières actualités technologiques.
      </p>

      <div className="flex gap-4">
        <Link
          href="/news"
          className="bg-secondaire text-white px-6 py-3 rounded-lg hover:opacity-90"
        >
          Lire les Actus
        </Link>

        <Link
          href="/abonnement"
          className="bg-primaire text-white px-6 py-3 rounded-lg hover:opacity-90"
        >
          S’abonner
        </Link>
      </div>
    </section>
  );
}