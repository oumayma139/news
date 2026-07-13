import Image from "next/image";
import Link from "next/link";

export default function NewsCard({ post }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <Image
        src={post.image}
        alt={post.title}
        width={800}
        height={500}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">
        <span className="bg-secondaire text-white px-3 py-1 rounded-full text-sm">
          {post.category}
        </span>

        <h2 className="font-[var(--font-titre)] text-2xl text-primaire mt-3">
          {post.title}
        </h2>

        <p className="mt-3 text-gray-600">{post.excerpt}</p>

        <p className="text-sm text-gray-500 mt-4">
          {post.author} • {post.publishedAt}
        </p>

       <Link
  href={`/news/${post.id}`} 
  className="inline-block mt-6 bg-secondaire text-white px-4 py-2 rounded-lg hover:opacity-90"
>
  Lire la suite 
</Link>
      </div>
    </div>
  );
}