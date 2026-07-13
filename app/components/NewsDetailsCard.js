import Image from 'next/image';
import Link from 'next/link';

export default function NewsDetailsCard({ post }) {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-6 font-corps">
     
      <div className="flex justify-between items-center mb-6">
        <span className="bg-amber-100 text-secondaire text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
          {post.category}
        </span>
        <Link href="/news" className="text-primaire hover:underline text-sm font-medium font-titre">
          ← Retour aux actualités
        </Link>
      </div>

      
      <h1 className="text-2xl md:text-4xl font-bold font-titre text-gray-900 mb-4 leading-tight">
        {post.title}
      </h1>

      
      <div className="flex flex-wrap gap-4 text-xs text-gray-500 pb-4 border-b border-gray-100 mb-6">
        <div>Par <span className="font-semibold text-gray-700">{post.author}</span></div>
        <div>•</div>
        <div>Publié le {post.publishedAt}</div>
        <div>•</div>
        <div>{post.readingTime} min de lecture</div>
      </div>

     
      <div className="relative w-full h-[400px] rounded-lg overflow-hidden mb-6 bg-gray-50">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      
      <div className="text-gray-800 text-lg leading-relaxed space-y-4">
        <p className="font-semibold text-gray-900 text-xl mb-4 italic">
          {post.excerpt}
        </p>
        <p>
          {post.content}
        </p>
      </div>
    </div>
  );
}