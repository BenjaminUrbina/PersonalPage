// Convierte una ruta de /public (ej: "/photos/yo.jpg") en la ruta correcta
// según dónde esté publicado el sitio. En GitHub Pages queda
// "/PersonalPage/photos/yo.jpg"; en desarrollo queda "/photos/yo.jpg".
// Los links externos (http...) se dejan tal cual.
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
