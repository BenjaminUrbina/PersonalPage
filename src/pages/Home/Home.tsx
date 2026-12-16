import { useState } from "react";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import ExperienceSection from "./sections/Experience";
import Contact from "./sections/Contact";
import Lightbox, { type Photo } from "../../components/Lightbox/Lightbox";
import "./Home.css";

export default function Home() {
  const [photo, setPhoto] = useState<Photo | null>(null);
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <ExperienceSection onOpenPhoto={setPhoto} />
      <Contact />
      {photo && <Lightbox photo={photo} onClose={() => setPhoto(null)} />}
    </>
  );
}
