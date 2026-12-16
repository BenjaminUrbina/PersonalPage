import { profile } from "../../../data/content";
import SocialLinks from "../../../components/SocialLinks/SocialLinks";

export default function Contact() {
  return (
    <section id="contacto" className="section contact">
      <h2>Hablemos</h2>
      <p className="lead">¿Tienes un proyecto o una oportunidad? Escríbeme.</p>
      <a className="btn btn-primary" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <SocialLinks />
    </section>
  );
}
