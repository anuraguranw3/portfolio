import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CursorGlow from "./components/CursorGlow";
import { profile } from "./data";

export default function App() {
  return (
    <div className="relative bg-ink">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-white/5 py-8 px-3 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind and Framer Motion.
      </footer>
    </div>
  );
}
