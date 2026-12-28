import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { ArticleRow } from "../components/ArticleRow";
import { siteConfig } from "../siteConfig";
import { formatDate, getInsight, relatedInsights } from "../content/insights";
import NotFound from "./NotFound";

export default function Insight() {
  const article = getInsight(useParams().slug);
  if (!article) return <NotFound />;

  return (
    <article>
      <header className="wrap pb-14 pt-10 lg:pb-20 lg:pt-14">
        <Link to="/insights" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Insights</Link>
        <h1 className="display mt-6 max-w-[18ch]">{article.title}</h1>
        <p className="lead mt-6 max-w-[52ch] text-blush">{article.summary}</p>
        <p className="mt-8 text-blush">By <Link to="/about" className="link" rel="author">{siteConfig.name}</Link><br />{article.category}<br />{formatDate(article.date)}, {article.minutes} min read</p>
      </header>

      <div className="on-paper">
        <div className="wrap section">
          {article.youtube && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${article.youtube}`}
              title={article.title}
              loading="lazy"
              allowFullScreen
              className="mx-auto mb-14 aspect-video w-full max-w-[60rem]"
            />
          )}
          {/* The HTML comes from our own Markdown files, never from visitors. */}
          <div className="prose mx-auto max-w-[42rem] text-[1.16rem] leading-[1.68]" dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
        <section className="wrap pb-[clamp(4.5rem,10vw,9rem)]">
          <h2 className="title mb-10">Read next</h2>
          {relatedInsights(article).map((a) => <ArticleRow key={a.slug} article={a} />)}
        </section>
      </div>
    </article>
  );
}
