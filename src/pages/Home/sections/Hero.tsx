import { asset } from "../../../utils/asset";
import { profile } from "../../../data/content";
import SocialLinks from "../../../components/SocialLinks/SocialLinks";

export default function Hero() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <section id="inicio" className="hero">
      {profile.avatar ? (
        <img className="avatar" src={asset(profile.avatar)} alt={profile.name} />
      ) : (
        <div className="avatar avatar-fallback">{initials}</div>
      )}
      <p className="eyebrow">
        {profile.role} · {profile.location}
      </p>
      <h1>{profile.name}</h1>
      <p className="tagline">{profile.tagline}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#proyectos">
          Ver proyectos
        </a>
        {profile.cv && (
          <a className="btn" href={asset(profile.cv)} target="_blank" rel="noreferrer">
            Descargar CV
          </a>
        )}
      </div>
      <SocialLinks />
    </section>
  );
}
