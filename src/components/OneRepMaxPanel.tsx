import { useState } from 'react';
import type { LiftKey } from '../types/workout';
import { epley, fmt, type OneRepMaxes } from '../lib/load';

const LIFTS: { key: LiftKey; label: string }[] = [
  { key: 'press_banco', label: 'Press de pecho (máquina)' },
  { key: 'sentadilla', label: 'Sentadilla' },
  { key: 'peso_muerto', label: 'Peso muerto' },
  { key: 'hip_thrust', label: 'Hip thrust' },
];

interface Props {
  rms: OneRepMaxes;
  onChange: (next: OneRepMaxes) => void;
}

function Calculator({ onUse }: { onUse: (kg: number) => void }) {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const est = epley(parseFloat(weight.replace(',', '.')), parseInt(reps, 10));

  return (
    <div className="rm-calc">
      <input
        inputMode="decimal"
        placeholder="kg"
        aria-label="Peso levantado en kg"
        value={weight}
        onChange={e => setWeight(e.target.value)}
      />
      <span>×</span>
      <input
        inputMode="numeric"
        placeholder="reps"
        aria-label="Repeticiones"
        value={reps}
        onChange={e => setReps(e.target.value)}
      />
      <button type="button" disabled={!est} onClick={() => onUse(Math.round(est * 2) / 2)}>
        {est ? `≈ ${fmt(Math.round(est * 2) / 2)} kg · usar` : 'estimar'}
      </button>
    </div>
  );
}

export default function OneRepMaxPanel({ rms, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [calcFor, setCalcFor] = useState<LiftKey | null>(null);
  const missing = LIFTS.filter(l => !rms[l.key]).length;

  const set = (key: LiftKey, raw: string) => {
    const n = parseFloat(raw.replace(',', '.'));
    const next = { ...rms };
    if (Number.isFinite(n) && n > 0) next[key] = n;
    else delete next[key];
    onChange(next);
  };

  return (
    <section className="panel">
      <button className="panel-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>Mis 1RM</span>
        <span className="panel-hint">
          {missing ? `${missing} sin cargar` : 'cargados'} {open ? '▴' : '▾'}
        </span>
      </button>
      {open && (
        <div className="panel-body">
          <p className="panel-note">
            Las cargas de los ejercicios principales se calculan como % de tu 1RM. Si no lo medís,
            estimalo con un peso y las repeticiones que lograste (fórmula de Epley; es aproximado).
          </p>
          {LIFTS.map(l => (
            <div className="rm-row" key={l.key}>
              <label htmlFor={`rm-${l.key}`}>{l.label}</label>
              <div className="rm-input">
                <input
                  id={`rm-${l.key}`}
                  inputMode="decimal"
                  placeholder="—"
                  value={rms[l.key] ?? ''}
                  onChange={e => set(l.key, e.target.value)}
                />
                <span>kg</span>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setCalcFor(c => (c === l.key ? null : l.key))}
                >
                  estimar
                </button>
              </div>
              {calcFor === l.key && (
                <Calculator
                  onUse={kg => {
                    set(l.key, String(kg));
                    setCalcFor(null);
                  }}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
