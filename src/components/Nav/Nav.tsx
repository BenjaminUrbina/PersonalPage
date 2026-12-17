import "./Nav.css";

const items = [
  ["sobre-mi", "Sobre mí"],
  ["proyectos", "Proyectos"],
  ["experiencia", "Experiencia"],
  ["contacto", "Contacto"],
];

export default function Nav() {
  return (
    <header className="nav">
      <nav>
        {items.map(([id, label]) => (
          <a key={id} href={`${import.meta.env.BASE_URL}#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
