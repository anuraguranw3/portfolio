import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data";

function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const delay = deleting ? 40 : text === word ? 1400 : 90;
    const t = setTimeout(() => {
      if (!deleting && text === word) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        return setIndex((i) => i + 1);
      }
      setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return (
    <span className="gradient-text">
      {text}
      <span className="animate-blink ml-0.5 text-accent2">|</span>
    </span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden py-10 px-6">
      {/* animated blobs */}
      <div aria-hidden className="absolute inset-0 z-0">
        <div className="animate-blob absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div
          className="animate-blob absolute right-[10%] top-[30%] h-80 w-80 rounded-full bg-accent2/20 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="animate-blob absolute bottom-[10%] left-[40%] h-72 w-72 rounded-full bg-accent3/20 blur-3xl"
          style={{ animationDelay: "-9s" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <motion.p variants={item} className="mb-4 font-display text-accent2 font-bold text-xl md:text-2xl">
          Hi there, I'm
        </motion.p>
        <motion.h1 variants={item} className="text-4xl font-bold leading-tight sm:text-6xl md:text-8xl">
          {profile.name}
        </motion.h1>
        <motion.h2 variants={item} className="mt-4 h-12 text-2xl font-medium sm:text-4xl md:text-6xl">
          <Typewriter words={profile.roles} />
        </motion.h2>
        <motion.p variants={item} className="mt-6 max-w-xl text-md md:text-lg text-gray-400">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-linear-to-r from-accent to-accent3 text-sm md:text-lg px-4 md:px-8 py-3 font-medium text-white shadow-lg shadow-accent/30"
          >
            View my work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border  border-white/20 text-sm md:text-lg px-4 md:px-8 py-3 font-medium text-white backdrop-blur transition hover:border-accent2 hover:text-accent2"
          >
            Contact me
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.6 }}
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/30 pt-2">
          <div className="h-2 w-1 rounded-full bg-white/70" />
        </div>
      </motion.a>
    </section>
  );
}
