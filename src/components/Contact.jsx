import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { profile } from "../data";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-panel px-4 py-3 text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\nFrom: ${d.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-3xl px-6 py-28">
      <Reveal>
        <h2 className="text-center text-4xl font-bold sm:text-5xl">
          Let's <span className="gradient-text">work together</span>
        </h2>
        <p className="mt-4 text-center text-gray-400">
          Have a project in mind or just want to say hi? Drop me a message.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <form onSubmit={onSubmit} className="mt-12 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <input name="name" required placeholder="Your name" className={fieldClass} />
            <input name="email" type="email" required placeholder="Your email" className={fieldClass} />
          </div>
          <textarea name="message" required rows={5} placeholder="Your message" className={fieldClass} />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-xl bg-linear-to-r from-accent to-accent3 py-3 font-medium text-white shadow-lg shadow-accent/30"
          >
            Send message
          </motion.button>
          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center text-accent2"
              >
                Opening your email app... thanks for reaching out!
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-12 flex justify-center gap-6">
          {profile.socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4 }}
              className="text-gray-400 transition hover:text-accent2"
            >
              {s.label}
            </motion.a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
