import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Loader from "./Loader";
import { useIntroDone } from "@/lib/intro";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Toaster } from "../ui/toast";
import { pageview } from "@/lib/analytics";
import { smooth, startSmoothScroll } from "@/lib/smooth";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const ready = useIntroDone();
  const lastPath = useRef(pathname);

  useEffect(() => {
    startSmoothScroll();
  }, []);

  useEffect(() => {
    // A new page always starts at the top, so it never opens at the previous
    // page's scroll position (e.g. down at the footer, with the navbar tucked).
    const newPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    if (newPage || !hash) smooth.to(0, true);
    if (!hash) return;
    // Pages load lazily: wait for the anchor to exist (up to ~10s), then glide to it.
    let tries = 0;
    let id = 0;
    const find = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) smooth.to(el);
      else if (tries++ < 100) id = window.setTimeout(find, 100);
    };
    id = window.setTimeout(find, newPage ? 80 : 0);
    return () => clearTimeout(id);
  }, [pathname, hash]);

  useEffect(() => pageview(pathname), [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-cobalt"
      >
        Skip to content
      </a>
      <Navbar />
      {/* Client pages are blanked out in heatmap recordings */}
      <main id="main" {...(/^\/(login|portal)/.test(pathname) && { "data-clarity-mask": "true" })}>
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      <AnimatePresence>{!ready && typeof window !== "undefined" && <Loader key="loader" />}</AnimatePresence>
    </>
  );
}
