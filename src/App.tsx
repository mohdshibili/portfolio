import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { Cursor, Loader } from "./components/Chrome";
import Toolbar from "./components/Toolbar";
import { Contact, Experience, Hero } from "./components/Sections";
import { About, Credentials, Results, Skills } from "./components/Bento";
import Projects from "./components/Projects";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [fontsReady, setFontsReady] = useState(false);
  const [entered, setEntered] = useState(false);

  // Wait for the web fonts, but never longer than 1.2 s on a slow network
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setFontsReady(true);
      }
    };
    document.fonts.ready.then(finish);
    const t = setTimeout(finish, 1200);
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

  const onDone = useCallback(() => setEntered(true), []);

  return (
    <>
      <Loader ready={fontsReady} onDone={onDone} />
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
