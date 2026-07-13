import NewsCard from "./NewsCard";

export default function NewsList({ posts }) {
  return (
    <section className="py-10 px-6">

      <h1 className="font-[var(--font-titre)] text-4xl text-primaire text-center mb-8">
        Toutes les actualités
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {posts.map((post) => (
          <NewsCard
            key={post.id}
            post={post}
          />
        ))}
      </div>

    </section>
  );
}