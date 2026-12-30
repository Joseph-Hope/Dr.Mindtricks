import { Link, useLocation } from "react-router";
import { ArrowRight } from "lucide-react";
import { instagramLink, siteConfig, whatsappLink } from "../siteConfig";
import { navItems } from "./Header";
import { Clocks } from "./Clocks";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { NotOpenYet } from "./NotOpenYet";

export function Footer() {
  const onContact = useLocation().pathname.startsWith("/contact");

  return (
    <footer className="overflow-x-clip bg-field">
      {!onContact && (
        <section className="section wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            {siteConfig.takingClients ? (<>
            <h2 className="title">Have something to build, fix or grow?</h2>
            <p className="lead mt-6 max-w-[44ch] text-blush">
              Tell me what you are trying to do. I&rsquo;m open to work in Kenya, South Korea and anywhere in between.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-main">Work with me <ArrowRight size={18} /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsAppIcon size={18} /> WhatsApp</a>
            </div>
            </>) : (<>
              <h2 className="title">Learn with me for now</h2>
              <NotOpenYet className="mt-6" />
            </>)}
          </div>
          <Clocks className="mx-auto max-w-[42rem]" />
        </section>
      )}

      <div className="bg-deep">
      <div className="wrap">
        <div className="flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-semibold">{siteConfig.studio}</p>
            <p className="mt-1 text-blush">Think. Create. Grow.</p>
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="mt-2 inline-block py-2 hover:text-peach">{siteConfig.email}</a>}
            <div className="-ml-2.5 mt-4 flex">
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center hover:text-peach" aria-label="Instagram"><InstagramIcon /></a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center hover:text-peach" aria-label="WhatsApp"><WhatsAppIcon /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-4">
              {[...navItems, { to: "/services/posters", label: "Posters" }].map((item) => (
                <li key={item.to}><Link to={item.to} className="block py-2 text-blush hover:text-white">{item.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="pb-10 text-[0.95rem] text-blush" suppressHydrationWarning>© {new Date().getFullYear()} {siteConfig.studio}</p>
      </div>
      </div>
    </footer>
  );
}
