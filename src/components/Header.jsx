import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LensMark } from "./Icons";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/mindguide", label: "MindGuide" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 66rem)");
    const onWide = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-navy">
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link to="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[1.12rem] font-[640] tracking-[-0.01em] [font-stretch:110%]">
          <LensMark className="h-[1.1rem]" />
          Dr. Mindtricks
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(1rem,1.9vw,1.9rem)] nav:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className="py-2 text-[0.98rem] text-mist decoration-cyan decoration-2 underline-offset-[0.5em] transition-colors hover:text-white aria-[current=page]:text-white aria-[current=page]:underline"
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-gold min-h-11 whitespace-nowrap px-5 py-2 text-[0.98rem]">
            Let&rsquo;s work together
          </Link>
        </nav>

        <button type="button" className="-mr-2 grid h-12 w-12 place-items-center nav:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto bg-navy nav:hidden"
          >
            <div className="wrap flex min-h-full flex-col justify-between gap-8 pb-8 pt-4">
              <ul>
                {navItems.map((item) => (
                  <li key={item.to} className="border-b border-line">
                    <NavLink to={item.to} end={item.to === "/"} onClick={() => setOpen(false)} className="block py-3 text-[1.7rem] font-[580] tracking-[-0.02em] [font-stretch:110%] aria-[current=page]:text-cyan">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-gold w-full">Let&rsquo;s work together</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
