import { asset } from "../lib/asset";
import { LensPortrait } from "../components/LensPortrait";

const journey = [
  {
    title: "Design and visual work",
    text: "Graphic design, visual communication and digital media, made with Adobe Creative Cloud. It taught me to ask what a person sees first and what they feel about it.",
  },
  {
    title: "Software engineering",
    text: "I completed a Diploma in Software Engineering at GoMyCode in 2025. HTML, CSS, JavaScript and React let me build the things I had been drawing.",
  },
  {
    title: "Marketing and AI",
    text: "Good work still has to reach people. Marketing, automation and AI tools connect what I make to the results a business needs from it.",
  },
  {
    title: "Creative Labs",
    text: "Dr. Mindtricks Creative Labs brings these together in one place, for client work and for products of my own such as Selftrick.",
  },
];

const skills = [
  { title: "Technical", items: ["HTML and CSS", "JavaScript", "React", "Tailwind CSS", "Responsive, accessible interfaces", "AI tools and automation"] },
  { title: "Creative", items: ["UI/UX design", "Graphic design", "Adobe Creative Cloud", "Video editing", "Motion graphics", "Visual communication"] },
  { title: "Growth", items: ["Marketing strategy", "Content planning", "Social media", "SEO", "Google Ads", "Business research"] },
];

const philosophy = [
  { id: "think", word: "Think.", text: "Every project starts with questions. Who is it for, what is in the way, and what would a good result look like? It is cheaper to change a sentence than a finished website." },
  { id: "create", word: "Create.", text: "Then I make something real, early. A working draft gets better answers than a long meeting, and craft matters in the details people touch." },
  { id: "grow", word: "Grow.", text: "Launch is where the learning starts. We look at what people do, improve it, and help more of the right people find it." },
];

export default function About() {
  return (
    <>
      <section className="on-paper relative overflow-hidden">
        <p className="absolute right-[-2vw] top-24 select-none text-[clamp(11rem,33vw,34rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] text-orange/10 [font-stretch:62%]" aria-hidden="true">Mind</p>
        <span className="live light light-a bottom-[-10rem] left-[calc(50%-17rem)] h-[40rem] w-[40rem] opacity-60 lg:left-auto lg:right-[-6rem] lg:h-[54rem] lg:w-[58rem]" />
        <div className="wrap relative grid items-end gap-10 pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:pt-16">
          <div className="pb-4 lg:pb-24">
            <h1 className="display text-mark">I like problems that need more than one skill</h1>
            <p className="lead mt-8 max-w-[52ch] text-clay">
              I&rsquo;m a software engineer and creative designer. I build web-based products, design how they look and feel, and work out how people will find them. I enjoy taking an idea that is still fuzzy and turning it into something you can use.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
            <img src={asset("images/portrait.webp")} alt="" className="live ghost absolute bottom-0 right-[-8%] w-[116%] max-w-none opacity-20 mix-blend-multiply sepia saturate-[5] hue-rotate-[-22deg] dark:mix-blend-screen dark:hue-rotate-[225deg] lg:right-[-18%] lg:w-[116%]" />
            <LensPortrait eager sizes="(min-width: 64rem) 36rem, 26rem" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="title max-w-[18ch]">How the pieces came together</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:mt-16 md:grid-cols-2">
            {journey.map((step) => (
              <div key={step.title} className="rise border-t-2 border-white/50 pt-5">
                <h3 className="heading">{step.title}</h3>
                <p className="mt-3 max-w-[52ch] text-blush">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-paper section">
        <div className="wrap">
        <h2 className="sr-only">My philosophy</h2>
        <div className="space-y-16 md:space-y-24">
          {philosophy.map((p) => (
            <div key={p.id} className="grid items-end gap-x-14 gap-y-4 md:grid-cols-[1.25fr_1fr]">
              <h3 className={`text-[clamp(4.2rem,12vw,11rem)] font-semibold leading-[0.8] tracking-[-0.045em] widen w-${p.id}`}>{p.word}</h3>
              <p className="rise lead max-w-[44ch] text-clay">{p.text}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="title">What I work with</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {skills.map((group) => (
              <div key={group.title} className="rise">
                <h3 className="heading">{group.title}</h3>
                <ul className="mt-4">
                  {group.items.map((item) => <li key={item} className="border-t border-white/25 py-2.5">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep">
        <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <div>
            <h2 className="title">Kenya, South Korea and the space between</h2>
            <p className="lead mt-6 max-w-[48ch] text-blush">
              I look at business and technology from two places at once. Kenya and South Korea have different habits, tools and expectations, and comparing them shows which ideas travel and which ones need rethinking. That view is useful to any brand that wants to reach beyond its home market.
            </p>
          </div>
          <div>
            <h2 className="title">Where this is going</h2>
            <p className="lead mt-6 max-w-[48ch] text-blush">
              I want Creative Labs to grow into a home for useful digital products, starting with Selftrick, alongside work with businesses that want to grow through technology and good design. When I&rsquo;m away from the screen, you&rsquo;ll find me at the piano.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
