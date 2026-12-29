import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Header } from "./components/Header";
import { MotionToggle } from "./components/MotionToggle";
import { Footer } from "./components/Footer";
import { getMeta } from "./lib/meta";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Project from "./pages/Project";
import Insights from "./pages/Insights";
import Insight from "./pages/Insight";
import Consultancy from "./pages/Consultancy";
import ContentMonth from "./pages/ContentMonth";
import Posters from "./pages/Posters";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Selftrick from "./selftrick/Selftrick";

function usePageChange() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return pathname;
}

export default function App() {
  const pathname = usePageChange();

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed left-4 top-0 z-[60] -translate-y-full bg-peach px-4 py-3 font-semibold text-night focus:translate-y-4">Skip to content</a>
      <Header />
      <main id="main" key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/consultancy" element={<Consultancy />} />
          <Route path="/services/content-month" element={<ContentMonth />} />
          <Route path="/services/posters" element={<Posters />} />
          <Route path="/products" element={<Products />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/selftrick" element={<Selftrick />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<Insight />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MotionToggle />
    </MotionConfig>
    </LazyMotion>
  );
}
