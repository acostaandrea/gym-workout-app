export type LiftKey = 'press_banco' | 'sentadilla' | 'peso_muerto' | 'hip_thrust';
export type ExerciseType = 'principal' | 'accesorio' | 'finalizador';

export interface WeekData {
  series: string;
  carga: number | string | null;
  /** % del 1RM. Si el ejercicio tiene `lift` y hay 1RM cargado, la app calcula los kg. */
  pct?: number;
}

export interface Exercise {
  nombre: string;
  tipo?: ExerciseType;
  grupo?: string;
  descanso?: string;
  nota?: string;
  /** Ejercicio al que se le calcula la carga a partir del 1RM. */
  lift?: LiftKey;
  /** Carpeta en public/exercises/ con las imágenes 0.jpg (inicio) y 1.jpg (final). */
  imagen?: string;
  /** true si la imagen es de una variante parecida y no del ejercicio exacto. */
  imagen_aprox?: boolean;
  semana_1: WeekData;
  semana_2: WeekData;
  semana_3: WeekData;
  semana_4: WeekData;
}

export interface DayRoutine {
  titulo?: string;
  ejercicios: Exercise[];
  finalizador: Exercise[];
}

export interface WorkoutRoutine {
  rutina_ejercicios: {
    dia_1: DayRoutine;
    dia_2: DayRoutine;
  };
}
