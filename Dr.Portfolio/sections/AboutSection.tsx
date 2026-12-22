import { Music } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { AnimatedText } from "../components/AnimatedText";
import { ContactButton } from "../components/ContactButton";
import { siteConfig } from "../siteConfig";

const BASE =
  "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center bg-[#0C0C0C] px-5 py-36 sm:px-8 sm:py-28 md:px-10 md:py-20"
      style={{ overflowX: "clip" }}
    >
      {/* Decorative 3D images */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      >
        <img src={`${BASE}/moon_icon.11395d36.png`} alt="" className="w-full" />
      </FadeIn>
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      >
        <img src={`${BASE}/p59_1.4659672e.png`} alt="" className="w-full" />
      </FadeIn>
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      >
        <img src={`${BASE}/lego_icon-1.703bb594.png`} alt="" className="w-full" />
      </FadeIn>
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      >
        <img src={`${BASE}/Group_134-1.2e04f3ce.png`} alt="" className="w-full" />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40} as="h2" className="hero-heading text-center font-black uppercase leading-none tracking-tight">
            <span style={{ fontSize: "clamp(3rem, 12vw, 160px)", display: "block" }}>
              About me
            </span>
          </FadeIn>

          <div className="flex max-w-[620px] flex-col gap-6">
            {siteConfig.about.map((para, i) => (
              <AnimatedText
                key={i}
                text={para}
                className="text-center font-medium leading-relaxed text-[#D7E2EA]"
                style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
              />
            ))}
          </div>

          {/* Hobbies */}
          <FadeIn delay={0.1} className="flex flex-col items-center gap-4">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#D7E2EA]/60">
              Hobbies
            </span>
            <div className="flex flex-wrap justify-center gap-3">
              {siteConfig.hobbies.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] sm:text-base"
                >
                  <Music size={18} />
                  {h} 🎹
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
