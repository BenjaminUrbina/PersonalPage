import { asset } from "../../../utils/asset";
import { experience } from "../../../data/content";
import type { Photo } from "../../../components/Lightbox/Lightbox";

export default function ExperienceSection({
  onOpenPhoto,
}: {
  onOpenPhoto: (p: Photo) => void;
}) {
  return (
    <section id="experiencia" className="section">
      <h2>Experiencia Destacada</h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.company + e.period}>
            <span className="period">{e.period}</span>
            <h3>
              {e.role} <span className="muted">· {e.company}</span>
            </h3>
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {e.photos && e.photos.length > 0 && (
              <div className="thumbs">
                {e.photos.map((ph) => (
                  <button
                    key={ph.src}
                    onClick={() => onOpenPhoto(ph)}
                    aria-label={ph.caption}
                  >
                    <img src={asset(ph.src)} alt={ph.caption} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
