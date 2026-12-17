import { asset } from "../../../utils/asset";
import type { CSSProperties } from "react";
import { profile, links, technologies } from "../../../data/content";

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <h2>Sobre mí</h2>
      {profile.bio.map((p, i) => (
        <p key={i} className="lead">
          {p}
        </p>
      ))}
      {links.length > 0 && (
        <ul className="link-list">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.url} target="_blank" rel="noreferrer">
                {l.label} <span aria-hidden>→</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {technologies.length > 0 && (
        <>
          <h2 className="section-subtitle">Tecnologías que me interesan</h2>
          <ul className="tech-list">
            {technologies.map((t) => (
              <li key={t.name} className="tech-item">
                <span
                  className="tech-icon"
                  role="img"
                  aria-label={t.alt}
                  style={{ "--icon": `url("${asset(t.icon)}")` } as CSSProperties}
                />
                <span>{t.name}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
