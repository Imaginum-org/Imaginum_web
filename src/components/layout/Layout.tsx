import { useEffect } from "react";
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

  useEffect(() => {
    startSmoothScroll();
  }, []);

  useEffect(() => {
    if (hash) {
      // Wait a frame so lazy pages have rendered their anchors.
      const id = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) smooth.to(el);
      }, 120);
      return () => clearTimeout(id);
    }
    smooth.to(0, true);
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
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      <AnimatePresence>{!ready && typeof window !== "undefined" && <Loader key="loader" />}</AnimatePresence>
    </>
  );
}
