import { lazy, Suspense, useState } from 'react';
import type { Variant } from '../types/workout';

// three.js se descarga recién al abrir la primera animación.
const Exercise3D = lazy(() => import('./Exercise3D'));

interface Props {
  name: string;
  anim: string;
  approx?: boolean;
  variants?: Variant[];
}

/** Animación del ejercicio y de sus variantes. Solo hay una abierta por tarjeta. */
export default function ExerciseMedia({ name, anim, approx, variants }: Props) {
  const [shown, setShown] = useState<string | null>(null);
  const [list, setList] = useState(false);
  const variant = variants?.find(v => v.anim === shown);

  return (
    <div className="media">
      <div className="media-actions">
        <button className="link-btn" onClick={() => setShown(s => (s === anim ? null : anim))} aria-expanded={shown === anim}>
          {shown === anim ? 'Ocultar ejercicio ▴' : 'Ver cómo se hace ▾'}
        </button>
        {variants && (
          <button className="link-btn" onClick={() => setList(l => !l)} aria-expanded={list}>
            ¿Ocupado? Variantes {list ? '▴' : '▾'}
          </button>
        )}
      </div>
      {list && variants && (
        <div className="variants">
          {variants.map(v => (
            <button
              key={v.anim}
              className={shown === v.anim ? 'active' : ''}
              onClick={() => setShown(s => (s === v.anim ? null : v.anim))}
            >
              {v.nombre}
            </button>
          ))}
          <p>Trabajan músculos iguales o parecidos. La carga no es equivalente: ajustala.</p>
        </div>
      )}
      {shown && (
        <Suspense fallback={<p className="note">Cargando animación…</p>}>
          <Exercise3D key={shown} id={shown} name={variant?.nombre ?? name} />
          {shown === anim && approx && <p className="note">Referencia de un ejercicio parecido, no es idéntico.</p>}
        </Suspense>
      )}
    </div>
  );
}
