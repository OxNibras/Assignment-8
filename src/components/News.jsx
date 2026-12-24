import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import Article from "./Article";

const News = () => {
  const [news, setNews] = useState([]);
  useEffect(() => {
    fetch("/newsData.json")
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);
  useEffect(() => {
    document.title = "Gadget Heaven || Tech News";
  }, []);

  return (
    <div>
      <div className="text-center bg-[#9538E2] text-white py-8 space-y-4">
        <h1 className="text-4xl font-bold">Tech News</h1>
        <p className="max-w-xl mx-auto mb-5">
          Stay updated with the latest technology, gadgets and innovations from
          around the world
        </p>
        <a href="#news">
          <button className="py-3 cursor-pointer hover:scale-102  transition-all duration-300 bg-white text-[#9538E2] font-bold t px-6 rounded-4xl items-center flex gap-3 mx-auto">
            Explore Stories <ArrowDown size={19}></ArrowDown>
          </button>
        </a>
      </div>
      <h1 className="text-center text-2xl md:text-4xl font-bold mt-10 mb-2">Latest Tech News</h1>
      <p className="text-center text-gray-500 font-medium tracking-wide">Discover what's happening in the tech world.</p>
      <div
        id="news"
        className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"
      >
        {news.map((article) => (
          <Article article={article} key={article.id}></Article>
        ))}
      </div>
    </div>
  );
};

export default News;
