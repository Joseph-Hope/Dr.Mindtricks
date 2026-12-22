import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { InstagramIcon, WhatsAppIcon } from "../components/Icons";
import { instagramLink, siteConfig, whatsappLink } from "../siteConfig";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] px-5 pb-10 pt-24 sm:px-8 sm:pt-32 md:px-10 md:pt-40"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 text-center sm:gap-14">
        <FadeIn
          as="h2"
          y={40}
          className="hero-heading font-black uppercase tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)", lineHeight: 1 }}
        >
          Let&apos;s talk
        </FadeIn>

        <FadeIn delay={0.1}>
          <p
            className="max-w-xl font-light leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
          >
            Have an idea or a project in mind? Text me on WhatsApp or send a DM on
            Instagram — I reply fast.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:gap-6">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-sm font-medium uppercase tracking-widest text-[#0C0C0C] transition-transform duration-200 hover:scale-105 sm:text-base"
          >
            <WhatsAppIcon size={24} />
            WhatsApp
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={instagramLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-105 sm:text-base"
            style={{
              background:
                "linear-gradient(45deg, #F9A03F 0%, #DD2A7B 45%, #8134AF 75%, #515BD4 100%)",
            }}
          >
            <InstagramIcon size={24} />
            Instagram
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </FadeIn>
      </div>

      <footer className="mx-auto mt-24 flex max-w-5xl flex-col items-center justify-between gap-2 border-t border-[#D7E2EA]/15 pt-6 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60 sm:mt-32 sm:flex-row sm:text-sm">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span>{siteConfig.role}</span>
      </footer>
    </section>
  );
}
