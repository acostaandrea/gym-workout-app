import { useEffect, useRef, useState } from 'react';

const PRESETS = [60, 90, 120, 180];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function RestTimer() {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(0);
  const endsAt = useRef(0);

  const running = left > 0;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) navigator.vibrate?.([200, 100, 200]);
    }, 250);
    return () => window.clearInterval(id);
  }, [running]);

  const start = (seconds: number) => {
    endsAt.current = Date.now() + seconds * 1000;
    setLeft(seconds);
  };

  return (
    <div className="timer">
      {open && (
        <div className="timer-body" role="group" aria-label="Temporizador de descanso">
          <div className={`timer-clock ${left === 0 ? 'idle' : ''}`} aria-live="off">
            {left > 0 ? mmss(left) : 'Descanso'}
          </div>
          <div className="timer-presets">
            {PRESETS.map(p => (
              <button key={p} onClick={() => start(p)}>
                {mmss(p)}
              </button>
            ))}
            {left > 0 && <button onClick={() => setLeft(0)}>Parar</button>}
          </div>
        </div>
      )}
      <button
        className="timer-fab"
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Cerrar temporizador' : 'Abrir temporizador de descanso'}
      >
        {open ? '✕' : left > 0 ? mmss(left) : '⏱'}
      </button>
    </div>
  );
}
