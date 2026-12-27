import Reveal from "./Reveal";
import { skills } from "../data";

export default function Skills() {
  const row = [...skills, ...skills];
  return (
    <section id="skills" className="relative z-10 py-22">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="mb-12 text-3xl font-bold sm:text-5xl">
            My <span className="gradient-text">skills</span>
          </h2>
        </Reveal>
      </div>

      <Reveal>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-4 hover:[animation-play-state:paused]">
            {row.map((s, i) => (
              <span
                key={i}
                className="rounded-full border border-white/10 bg-panel px-6 py-3 font-display text-lg text-gray-200 transition hover:border-accent2 hover:text-accent2"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
