import type { Exercise, WeekData } from '../types/workout';

export type OneRepMaxes = Partial<Record<string, number>>;

/** Epley: 1RM = peso × (1 + reps / 30). Es una estimación, no una medición. */
export function epley(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0;
  return reps === 1 ? weight : weight * (1 + reps / 30);
}

export function roundToPlate(kg: number, step = 2.5): number {
  return Math.round(kg / step) * step;
}

export const fmt = (n: number) => String(n).replace('.', ',');

export interface LoadLabel {
  main: string;
  sub?: string;
}

export function loadLabel(exercise: Exercise, week: WeekData, rms: OneRepMaxes): LoadLabel {
  if (week.pct !== undefined) {
    const rm = exercise.lift ? rms[exercise.lift] : undefined;
    if (rm) return { main: `${fmt(roundToPlate((rm * week.pct) / 100))} kg`, sub: `${fmt(week.pct)}% 1RM` };
    return { main: `${fmt(week.pct)}% 1RM`, sub: 'cargá tu 1RM' };
  }
  const c = week.carga;
  if (c === null || c === undefined) return { main: 'Peso corporal' };
  if (typeof c === 'number') return { main: `${fmt(c)} kg` };
  return { main: /^[\d/.,\s]+$/.test(c) ? `${c} kg` : c };
}

export function seriesLabel(series: string): string {
  return series.replace(/(\d)x(\d)/g, '$1 × $2');
}
