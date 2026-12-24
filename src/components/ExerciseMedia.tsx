import { useState } from 'react';

interface Props {
  name: string;
  folder: string;
  approx?: boolean;
}

/**
 * Muestra las dos posiciones del ejercicio (inicio y final) alternando entre
 * ellas. Las imágenes se piden recién al abrir el panel, para no gastar datos.
 */
export default function ExerciseMedia({ name, folder, approx }: Props) {
  const [open, setOpen] = useState(false);
  const base = `${import.meta.env.BASE_URL}exercises/${folder}`;

  return (
    <div className="media">
      <button className="link-btn" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        {open ? 'Ocultar ejercicio ▴' : 'Ver cómo se hace ▾'}
      </button>
      {open && (
        <figure className="media-box">
          <div className="media-frames">
            <img src={`${base}/0.jpg`} alt={`${name}: posición inicial`} loading="lazy" />
            <img src={`${base}/1.jpg`} alt={`${name}: posición final`} loading="lazy" className="frame-b" />
          </div>
          <figcaption>
            Posición inicial y final{approx ? ' · referencia de un ejercicio parecido, no es idéntico' : ''}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
