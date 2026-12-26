import { useMemo } from 'react';
import workoutData from './data/workout_routine.json';
import type { Exercise, WorkoutRoutine } from './types/workout';
import { useLocalStorage } from './hooks/useLocalStorage';
import { loadLabel, seriesLabel, type OneRepMaxes } from './lib/load';
import OneRepMaxPanel from './components/OneRepMaxPanel';
import RestTimer from './components/RestTimer';
import ExerciseMedia from './components/ExerciseMedia';
import './App.css';

const routine = workoutData as WorkoutRoutine;
type DayKey = keyof WorkoutRoutine['rutina_ejercicios'];
type Week = 1 | 2 | 3 | 4;

const DAYS: { key: DayKey; label: string }[] = [
  { key: 'dia_1', label: 'Día 1' },
  { key: 'dia_2', label: 'Día 2' },
];
const WEEKS: Week[] = [1, 2, 3, 4];

export default function App() {
  const [day, setDay] = useLocalStorage<DayKey>('gym.day.v1', 'dia_1');
  const [week, setWeek] = useLocalStorage<Week>('gym.week.v1', 1);
  const [done, setDone] = useLocalStorage<string[]>('gym.done.v1', []);
  const [rms, setRms] = useLocalStorage<OneRepMaxes>('gym.rm.v1', {});

  const current = routine.rutina_ejercicios[day] ?? routine.rutina_ejercicios.dia_1;
  const doneSet = useMemo(() => new Set(done), [done]);
  const keyOf = (e: Exercise) => `${day}|${week}|${e.nombre}`;

  const principales = current.ejercicios.filter(e => e.tipo === 'principal');
  const accesorios = current.ejercicios.filter(e => e.tipo !== 'principal');
  const all = [...current.ejercicios, ...current.finalizador];
  const completed = all.filter(e => doneSet.has(keyOf(e))).length;
  const pct = all.length ? Math.round((completed / all.length) * 100) : 0;

  const toggle = (e: Exercise) =>
    setDone(prev => {
      const k = keyOf(e);
      return prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k];
    });

  const resetSession = () => {
    const keys = new Set(all.map(keyOf));
    setDone(prev => prev.filter(k => !keys.has(k)));
  };

  const card = (e: Exercise) => {
    const w = e[`semana_${week}`];
    const load = loadLabel(e, w, rms);
    const isDone = doneSet.has(keyOf(e));
    const type = e.tipo ?? 'accesorio';
    return (
      <li key={e.nombre} className={`card ${type} ${isDone ? 'done' : ''}`}>
        <div className="card-top">
          <div className="card-title">
            <h3>{e.nombre}</h3>
            {e.grupo && <span className="tag">{e.grupo}</span>}
          </div>
          <button
            className="check"
            onClick={() => toggle(e)}
            aria-pressed={isDone}
            aria-label={`${isDone ? 'Desmarcar' : 'Marcar'} ${e.nombre}`}
          >
            {isDone ? '✓' : ''}
          </button>
        </div>
        <div className="stats">
          <div className="stat">
            <span className="stat-label">Series × reps</span>
            <span className="stat-value">{seriesLabel(w.series)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Carga</span>
            <span className="stat-value">{load.main}</span>
            {load.sub && <span className="stat-sub">{load.sub}</span>}
          </div>
          {e.descanso && (
            <div className="stat">
              <span className="stat-label">Descanso</span>
              <span className="stat-value">{e.descanso}</span>
            </div>
          )}
        </div>
        {e.nota && <p className="note">{e.nota}</p>}
        {e.anim && <ExerciseMedia name={e.nombre} anim={e.anim} approx={e.anim_aprox} variants={e.variantes} />}
      </li>
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Gym Routine</h1>
        <div className="seg" role="tablist" aria-label="Día">
          {DAYS.map(d => (
            <button
              key={d.key}
              role="tab"
              aria-selected={day === d.key}
              className={day === d.key ? 'active' : ''}
              onClick={() => setDay(d.key)}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="seg small" role="tablist" aria-label="Semana">
          {WEEKS.map(w => (
            <button
              key={w}
              role="tab"
              aria-selected={week === w}
              className={week === w ? 'active alt' : ''}
              onClick={() => setWeek(w)}
            >
              Semana {w}
              {w === 4 && <em>descarga</em>}
            </button>
          ))}
        </div>
        <div className="progress" aria-label={`${completed} de ${all.length} ejercicios completados`}>
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
      </header>

      <main className="main">
        {current.titulo && <p className="day-title">{current.titulo}</p>}
        <OneRepMaxPanel rms={rms} onChange={setRms} />

        <section>
          <h2>Principales</h2>
          <ul className="grid">{principales.map(card)}</ul>
        </section>
        <section>
          <h2>Accesorios</h2>
          <ul className="grid">{accesorios.map(card)}</ul>
        </section>
        <section>
          <h2>Finalizador</h2>
          <ul className="grid">{current.finalizador.map(card)}</ul>
        </section>

        <footer className="footer">
          <span>
            {completed}/{all.length} completados
          </span>
          <span className="credit">Animaciones: TalktoFit 3D Exercises y gym3d (licencia MIT)</span>
          {completed > 0 && (
            <button className="link-btn" onClick={resetSession}>
              Reiniciar esta sesión
            </button>
          )}
        </footer>
      </main>
      <RestTimer />
    </div>
  );
}
