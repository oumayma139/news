import { news } from "@/app/data/news";
import NewsDetailsCard from "@/app/components/NewsDetailsCard";

export default async function Page({ params }) {

  const { id } = await params;

  const post = news.find(
    (item) => item.id === Number(id)
  );

  if (!post) {
    return (
      <h1 className="text-center text-red-500 text-3xl mt-10">
        Actualité introuvable
      </h1>
    );
  }

  return (
    <main className="py-10 px-6">
      <NewsDetailsCard post={post} />
    </main>
  );
}