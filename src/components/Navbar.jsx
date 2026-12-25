import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { navLinks, profile } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "bg-ink/70 backdrop-blur-lg border-b border-white/5" : ""
        }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-2xl font-bold">
          {profile.name.split(" ")[0]}
          <span className="text-accent2">.Dev</span>
        </a>

        <ul className="hidden gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="group relative text-lg text-gray-300 transition hover:text-white"
              >
                {l}
                <span className="absolute -bottom-1 left-0 h-0.75 w-0 bg-accent2 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setOpen(!open)}
        >
          <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }} className="h-0.5 w-6 bg-white" />
          <motion.span animate={{ opacity: open ? 0 : 1 }} className="h-0.5 w-6 bg-white" />
          <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }} className="h-0.5 w-6 bg-white" />
        </button>
      </nav>

      <div
        className={`grid bg-ink/95 transition-all duration-300 ease-out md:hidden ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
          }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-4 px-6 pb-6 text-center text-xl">
            {navLinks.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-gray-300"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <motion.div
        style={{ scaleX: progress }}
        className="h-0.5 origin-left bg-linear-to-r from-accent via-accent2 to-accent3"
      />
    </motion.header>
  );
}
