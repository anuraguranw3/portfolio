import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import Reveal from "./Reveal";
import { about } from "../data";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-12 text-3xl font-bold sm:text-5xl">
          About <span className="gradient-text">me</span>
        </h2>
      </Reveal>

      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-5 text-md sm:text-lg leading-relaxed text-gray-400">
          {about.text.map((p, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 * i}>
              <div className="rounded-2xl border border-white/10 bg-panel p-4 sm:p-6 text-center transition hover:-translate-y-1 hover:border-accent/50">
                <div className="font-display text-xl sm:text-4xl font-bold text-white">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm text-gray-500">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
