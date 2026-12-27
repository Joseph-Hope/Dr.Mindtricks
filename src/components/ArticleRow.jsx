import { Link } from "react-router";
import { formatDate } from "../content/insights";

export function ArticleRow({ article }) {
  return (
    <article className="rise group relative grid gap-x-10 gap-y-3 border-t border-paper-line py-8 md:grid-cols-[1fr_1.4fr] md:py-10">
      <p className="text-clay">
        {article.category}
        <span className="block">{formatDate(article.date)}, {article.minutes} min read</span>
      </p>
      <div>
        <h3 className="heading">
          <Link to={`/insights/${article.slug}`} className="decoration-red decoration-2 underline-offset-[0.2em] after:absolute after:inset-0 group-hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-[58ch] text-clay">{article.summary}</p>
      </div>
    </article>
  );
}
