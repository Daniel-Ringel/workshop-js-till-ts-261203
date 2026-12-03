// Rena funktioner för träningspassen. Inga sidoeffekter här.
import type { Workout, WorkoutType } from './types.ts';

export const createWorkout = (type: WorkoutType, minutes: number, date: string): Workout => ({
  id: crypto.randomUUID(),
  type,
  minutes,
  date,
});

export const addWorkout = (workouts: Workout[], workout: Workout): Workout[] => [...workouts, workout];

export const removeWorkout = (workouts: Workout[], id: string): Workout[] => workouts.filter((workout) => workout.id !== id);

export const filterByType = (workouts: Workout[], type: WorkoutType | 'all'): Workout[] =>
  type === 'all' ? workouts : workouts.filter((workout) => workout.type === type);

export const totalMinutes = (workouts: Workout[]): number =>
  workouts.reduce((sum, workout) => sum + workout.minutes, 0);

export const longestWorkout = (workouts: Workout[]): Workout =>
  workouts.reduce(
    (longest, workout) => (workout.minutes > longest.minutes ? workout : longest),
    workouts[0],
  );

export const typeLabel = (type: WorkoutType) => {
  switch (type) {
    case 'running':
      return 'Löpning';
    case 'yoga':
      return 'Yoga';
    case 'strength':
      return 'Styrka';
  }
};
