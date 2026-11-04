// Sparar och läser träningspassen i localStorage.

const KEY = 'workouts';

export const loadWorkouts = () => {
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : [];
};

export const saveWorkouts = (workouts) => {
  localStorage.setItem(KEY, JSON.stringify(workouts));
};
