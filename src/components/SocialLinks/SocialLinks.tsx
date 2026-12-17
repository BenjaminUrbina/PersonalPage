import { asset } from "../../utils/asset";
import type { CSSProperties } from "react";
import { socials } from "../../data/content";
import "./SocialLinks.css";

// El SVG se usa como máscara: su forma se "pinta" con el color del texto,
// así se ve bien en modo claro y oscuro aunque el archivo sea negro.
export default function SocialLinks() {
  return (
    <div className="socials">
      {socials.map((s) => (
        <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>
          {s.icon && (
            <span
              className="social-icon"
              aria-hidden
              style={{ "--icon": `url("${asset(s.icon)}")` } as CSSProperties}
            />
          )}
          <span>{s.name}</span>
        </a>
      ))}
    </div>
  );
}
