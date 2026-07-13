import NewsList from "../components/NewsList";
import { news } from "../data/news";

export default function NewsPage() {
  return (
    <main>
      <NewsList posts={news} />
    </main>
  );
}