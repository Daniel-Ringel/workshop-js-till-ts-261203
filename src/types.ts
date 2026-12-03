

export type Workout = {
  id: string;
  type: WorkoutType;
  minutes: number;
  date: string; // ÅÅ-MM-DD
}

export type WorkoutType = 'running' | 'yoga' | 'strength';