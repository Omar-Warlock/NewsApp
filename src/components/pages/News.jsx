import { useEffect, useState } from "react";
import NewsCard from "../NewsCard";
import { Loader2 } from "lucide-react";
function News({ country, category, articles = [], setArticles }) {
  const [loading, setLoading] = useState(false);
  const fetchAllNews = () => {
    setLoading(true);
    fetch(
      `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`,
    )
      .then((res) => res.json())
      .then((body) => setArticles(body.articles))
      .catch((err) => console.log(err.message))
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    fetchAllNews();
  }, [category]);
  return (
    <>
      {loading ? (
        <div className="bg-gray-200 dark:bg-gray-800 h-screen flex flex-col gap-3 items-center justify-center  min-h-screen">
          <Loader2 className="h-12 w-12 animate-spin dark:text-gray-200" />
          <h1 className="text-gray-800 text-xl font-semibold dark:text-gray-200">
            Loading...
          </h1>
        </div>
      ) : (
        <div className="bg-gray-200 dark:bg-gray-800 py-24 px-4 md:px-0  min-h-screen">
          <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-7">
            {articles.length > 0 &&
              articles.map((article, index) => {
                return <NewsCard key={index} article={article} />;
              })}
          </div>
        </div>
      )}
    </>
  );
}

export default News;
