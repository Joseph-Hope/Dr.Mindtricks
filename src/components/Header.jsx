import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LensMark } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { siteConfig } from "../siteConfig";

const action = siteConfig.takingClients
  ? { to: "/contact", label: "Let’s work together" }
  : { to: "/insights", label: "Read the articles" };

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/products", label: "Products" },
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
    <header className="sticky top-0 z-50 px-[clamp(0.75rem,2.6vw,2rem)] pt-3">
      <div className="glass glass-nav mx-auto flex h-16 max-w-[82rem] items-center justify-between gap-1 rounded-full pl-4 pr-1 sm:gap-2 sm:pl-6 sm:pr-2">
        <Link to="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[1.05rem] sm:gap-3 sm:text-[1.12rem] font-semibold tracking-[-0.01em] [font-stretch:110%]">
          <LensMark className="h-[1.1rem]" />
          Dr. Mindtricks
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-[clamp(0.9rem,1.8vw,1.9rem)] nav:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className="py-2 text-[0.98rem] text-blush decoration-peach decoration-2 underline-offset-[0.5em] transition-colors hover:text-white aria-[current=page]:text-white aria-[current=page]:underline"
            >
              {item.label}
            </NavLink>
          ))}
          <Link to={action.to} className="btn btn-main min-h-11 whitespace-nowrap px-5 py-2 text-[0.98rem]">
            {action.label}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center">
        <ThemeToggle />
        <button type="button" className="grid h-12 w-12 place-items-center nav:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="glass glass-nav absolute inset-x-[clamp(0.75rem,2.6vw,2rem)] top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[1.75rem] nav:hidden"
          >
            <div className="flex flex-col gap-6 p-5">
              <ul>
                {navItems.map((item) => (
                  <li key={item.to} className="border-b border-white/15">
                    <NavLink to={item.to} end={item.to === "/"} onClick={() => setOpen(false)} className="block py-2 text-[1.5rem] font-medium tracking-[-0.02em] [font-stretch:110%] aria-[current=page]:text-peach">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link to={action.to} onClick={() => setOpen(false)} className="btn btn-main w-full">{action.label}</Link>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
