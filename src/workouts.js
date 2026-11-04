// Rena funktioner för träningspassen. Inga sidoeffekter här.

export const createWorkout = (type, minutes, date) => ({
  id: crypto.randomUUID(),
  type,
  minutes,
  date,
});

export const addWorkout = (workouts, workout) => [...workouts, workout];

export const removeWorkout = (workouts, id) => workouts.filter((workout) => workout.id !== id);

export const filterByType = (workouts, type) =>
  type === 'all' ? workouts : workouts.filter((workout) => workout.type === type);

export const totalMinutes = (workouts) =>
  workouts.reduce((sum, workout) => sum + workout.minutes, 0);

export const longestWorkout = (workouts) =>
  workouts.reduce(
    (longest, workout) => (workout.minuts > longest.minutes ? workout : longest),
    workouts[0],
  );

export const typeLabel = (type) => {
  switch (type) {
    case 'run':
      return 'Löpning';
    case 'strength':
      return 'Styrka';
  }
};
