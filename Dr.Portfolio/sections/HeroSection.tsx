import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { ContactButton } from "../components/ContactButton";
import { siteConfig } from "../siteConfig";

const links = [
  { label: "About", href: "#about" },
  { label: "Price", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function HeroSection() {
  return (
    <section
      className="relative flex h-screen min-h-[560px] flex-col bg-[#0C0C0C]"
      style={{ overflowX: "clip" }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="relative z-20">
        <nav className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Heading */}
      <div className="relative z-20 mt-6 w-full overflow-hidden px-3 sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40} as="h1" className="hero-heading w-full whitespace-nowrap pb-[0.08em] text-center text-[11.5vw] font-black uppercase leading-none tracking-tight sm:text-[12vw] md:text-[12.5vw] lg:text-[13.5vw]">
          {siteConfig.name}
        </FadeIn>
      </div>

      {/* Portrait — real photo, magnetic hover */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:pointer-events-auto sm:top-auto sm:bottom-0 sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={siteConfig.avatar}
              alt={`${siteConfig.name} portrait`}
              className="aspect-[3/4] w-full object-cover"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 62% 58% at 50% 42%, #000 45%, transparent 100%)",
                maskImage:
                  "radial-gradient(ellipse 62% 58% at 50% 42%, #000 45%, transparent 100%)",
                filter: "contrast(1.05) brightness(0.95)",
              }}
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="flex-1" />

      {/* Bottom bar */}
      <div className="relative z-20 flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            a software engineer &amp; creative designer driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
