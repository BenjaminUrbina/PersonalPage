import { asset } from "../../utils/asset";
import { useEffect } from "react";
import "./Lightbox.css";

export type Photo = { src: string; caption: string };

export default function Lightbox({ photo, onClose }: { photo: Photo; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={asset(photo.src)} alt={photo.caption} />
        <figcaption>{photo.caption}</figcaption>
      </figure>
      <button className="lightbox-close" onClick={onClose} aria-label="Cerrar">
        ×
      </button>
    </div>
  );
}
