import { asset } from "../../../utils/asset";
import { projects } from "../../../data/content";

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <h2>Proyectos</h2>
      <p className="section-note">
        Algunos proyectos fueron desarrollados para empresas, por lo que su
        código no es público por motivos de seguridad y confidencialidad.
      </p>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className="card">
            {p.image ? (
              <img className="card-img" src={asset(p.image)} alt={p.title} />
            ) : (
              <div className="card-img card-img-fallback">{p.title[0]}</div>
            )}
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="card-links">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    Demo ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    Código ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
