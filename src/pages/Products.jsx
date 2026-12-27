import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { products } from "../content/products";
import { statuses } from "../content/status";

export default function Products() {
  const shownStatuses = Object.entries(statuses).filter(([id]) => products.some((p) => p.status === id));

  return (
    <>
      <section className="relative overflow-hidden">
        <span className="live light light-a -right-[18%] top-[-6rem] h-[44rem] w-[54rem] opacity-15 lg:opacity-70" />
        <div className="wrap relative pb-16 pt-12 lg:pb-24 lg:pt-20">
          <h1 className="display max-w-[13ch]">Tools I&rsquo;m making for everyday problems</h1>
          <p className="lead mt-8 max-w-[52ch] text-blush">Products grow here from small, working pieces. Each one carries a label, so you know what you can use today.</p>
        </div>
      </section>

      <div className="on-paper">
        {products.map((p, i) => (
          <section key={p.id} id={p.id} className={i ? "border-t-2 border-ink" : ""}>
            <div className="wrap grid gap-x-20 gap-y-10 py-[clamp(3.5rem,8vw,7rem)] lg:grid-cols-[1.25fr_1fr]">
              <div>
                <p className="tag">{statuses[p.status].label}</p>
                <h2 className="display mt-6 !text-[clamp(3rem,7vw,6.5rem)] text-red">{p.name}</h2>
                <p className="mt-6 max-w-[34ch] text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.35]">{p.line}</p>
              </div>
              <div className="lg:pt-14">
                <p className="lead text-clay">{p.description}</p>
                <ul className="mt-6">
                  {p.points.map((point) => (
                    <li key={point} className="flex gap-3 border-t border-paper-line py-3"><Check size={20} className="mt-1 shrink-0 text-red" aria-hidden="true" />{point}</li>
                  ))}
                </ul>
                <p className="border-t border-paper-line pt-3 font-semibold">{p.price}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Link to={p.link.to} className="btn btn-main">{p.link.label} <ArrowRight size={18} /></Link>
                  {p.project && <Link to={`/projects/${p.project}`} className="link">Read the case study</Link>}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-crimson">
        <div className="wrap grid gap-x-20 gap-y-8 py-16 md:grid-cols-[1fr_1.4fr]">
          <h2 className="heading">What the labels mean</h2>
          <dl>
            {shownStatuses.map(([id, s]) => (
              <div key={id} className="grid gap-x-8 border-t border-white/30 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold">{s.label}</dt>
                <dd className="text-blush">{s.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
