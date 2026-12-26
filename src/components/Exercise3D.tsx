import { useEffect, useRef, useState } from 'react';
import { ExercisePlayer } from '../player';

export default function Exercise3D({ id, name }: { id: string; name: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<ExercisePlayer | null>(null);
  const [status, setStatus] = useState<'cargando' | 'listo' | 'error'>('cargando');
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    let alive = true;
    setStatus('cargando');
    setPlaying(true);
    try {
      const p = new ExercisePlayer(canvas.current!, { data: `${import.meta.env.BASE_URL}data3d` });
      player.current = p;
      p.load(id, 'female', [1, 0.6, 0.4, 0.3, 0.3, 0.3])
        .then(() => alive && setStatus('listo'))
        .catch(() => alive && setStatus('error'));
    } catch {
      // Sin WebGL no se puede dibujar.
      setStatus('error');
    }
    return () => {
      alive = false;
      player.current?.dispose();
      player.current = null;
    };
  }, [id]);

  const toggle = () => {
    const p = player.current;
    if (!p) return;
    if (p.playing) p.pause();
    else p.play();
    setPlaying(p.playing);
  };

  return (
    <figure className="media-box">
      <canvas ref={canvas} className="stage" aria-label={`Animación 3D: ${name}`} />
      <figcaption>
        {status === 'cargando' && 'Cargando animación…'}
        {status === 'error' && 'No se pudo mostrar la animación.'}
        {status === 'listo' && (
          <button type="button" className="link-btn" onClick={toggle}>
            {playing ? 'Pausar' : 'Reproducir'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
