import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const root = () => document.documentElement;

// index.html makes the first choice before the page is drawn: the visitor's
// saved one, or else the setting on their device.
function apply(dark) {
  root().classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#08060d" : "#c8240d";
}

function saved() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

/** Switches between the red day look and the black and purple night look. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(root().classList.contains("dark"));
    const device = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (saved()) return;
      apply(device.matches);
      setDark(device.matches);
    };
    device.addEventListener("change", follow);
    return () => device.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    apply(!dark);
    setDark(!dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      // Without storage the choice lasts for this visit.
    }
  };

  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-white/15">
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
