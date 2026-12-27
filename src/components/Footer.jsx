import { Link, useLocation } from "react-router";
import { ArrowRight } from "lucide-react";
import { instagramLink, siteConfig, whatsappLink } from "../siteConfig";
import { navItems } from "./Header";
import { Clocks } from "./Clocks";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Footer() {
  const onContact = useLocation().pathname.startsWith("/contact");

  return (
    <footer className="bg-navy">
      {!onContact && (
        <section className="section wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal>
            <h2 className="title">Have something to build, fix or grow?</h2>
            <p className="lead mt-6 max-w-[44ch] text-mist">
              Tell me what you are trying to do. I&rsquo;m open to work in Kenya, South Korea and anywhere in between.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-gold">Work with me <ArrowRight size={19} /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsAppIcon size={19} /> WhatsApp</a>
            </div>
          </Reveal>
          <Reveal><Clocks className="mx-auto max-w-[36rem]" /></Reveal>
        </section>
      )}

      <div className="wrap">
        <div className="flex flex-col gap-10 border-t border-line py-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-semibold">{siteConfig.studio}</p>
            <p className="mt-1 text-mist">Think. Create. Grow.</p>
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="mt-2 inline-block py-1.5 hover:text-cyan">{siteConfig.email}</a>}
            <div className="-ml-2.5 mt-4 flex">
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center hover:text-cyan" aria-label="Instagram"><InstagramIcon /></a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center hover:text-cyan" aria-label="WhatsApp"><WhatsAppIcon /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-4">
              {navItems.map((item) => (
                <li key={item.to}><Link to={item.to} className="block py-1.5 text-mist hover:text-white">{item.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="pb-10 text-[0.95rem] text-mist" suppressHydrationWarning>© {new Date().getFullYear()} {siteConfig.studio}</p>
      </div>
    </footer>
  );
}
