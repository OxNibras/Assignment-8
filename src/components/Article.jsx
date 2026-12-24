import { ArrowUpRight, CalendarDays } from "lucide-react";

const Article = ({ article }) => {
  const {
    // id,
    title,
    badge,
    date,
    publisher,
    // description,
    image,
    imageAlt,
    url,
  } = article;
  return (
    <div className="shadow p-3 rounded-2xl space-y-8">
      <div className="relative">
        <img
          className="w-full h-100 object-cover rounded-xl"
          src={image}
          alt={imageAlt}
        />
        <span className="absolute bottom-0 left-1 translate-y-1/2 z-10 bg-purple-600 text-white text-xs font-bold uppercase px-4 py-1.5 rounded-full border-3 border-white">
          {badge}
        </span>
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl  font-bold">{title}</h1>
        <div className="flex items-center text-gray-500 font-semibold">
          <p className="flex items-center gap-2 border-r-2 border-gray-400 pr-4">
            <CalendarDays></CalendarDays> {date}
          </p>
          <span className="ml-4">{publisher}</span>
        </div>
        <a href={url} target="_blank">
          <button className="py-2 px-4 text-purple-600 rounded-4xl border-2 font-semibold border-purple-600 flex gap-1 items-center cursor-pointer hover:bg-purple-50 transition-all duration-300">
            Read Article <ArrowUpRight></ArrowUpRight>
          </button>
        </a>
      </div>
    </div>
  );
};

export default Article;
