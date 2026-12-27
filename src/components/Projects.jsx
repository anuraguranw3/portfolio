import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import { projects } from "../data";

function ProjectCard({ project, index }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <Reveal delay={(index % 2) * 0.15}>
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-panel"
      >
        <div className={`relative h-48 bg-gradient-to-br ${project.gradient}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.35),transparent_50%)]" />
          <span className="absolute bottom-4 left-5 font-display text-3xl font-bold text-white/90 transition-transform duration-500 group-hover:translate-x-2">
            0{index + 1}
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold">{project.title}</h3>
          <p className="mt-2 text-gray-400">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex gap-5 text-sm font-medium">
            <a href={project.link} className="text-accent2 transition hover:underline">
              Live demo ↗
            </a>
            <a href={project.code} className="text-gray-400 transition hover:text-white">
              Source code
            </a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-12 text-3xl font-bold sm:text-5xl">
          Featured <span className="gradient-text">projects</span>
        </h2>
      </Reveal>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
