import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Cursor } from "./components/Chrome";
import Toolbar from "./components/Toolbar";
import { Contact, Experience, Hero } from "./components/Sections";
import { About, Credentials, Results, Skills } from "./components/Bento";
import Projects from "./components/Projects";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [entered, setEntered] = useState(false);

  // Start once the web fonts are in (no loading screen), but never wait longer than 0.8 s
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setEntered(true);
      }
    };
    document.fonts.ready.then(finish);
    const t = setTimeout(finish, 800);
    return () => clearTimeout(t);
  }, []);

  // Smooth scrolling. Lenis runs its own rAF loop and stops it while idle.
  useEffect(() => {
    if (reduced || !entered) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -70 }, autoRaf: true });
    return () => lenis.destroy();
  }, [entered]);

  // Hero entrance, once (CSS keyframes, staggered with --d)
  useEffect(() => {
    if (!entered) return;
    document.querySelectorAll<HTMLElement>("[data-enter]").forEach((el, i) => el.style.setProperty("--d", `${i * 90}ms`));
    document.body.classList.add("is-entered");
  }, [entered]);

  return (
    <>
      <Cursor />
      <Toolbar />
      <main id="main">
        <Hero />
        <About />
        <Results />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
