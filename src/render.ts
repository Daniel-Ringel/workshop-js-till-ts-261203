// Skapar elementen.
import { typeLabel } from './workouts.js';
import type { Workout } from './types.ts';

export const renderWorkout = (workout: Workout, onRemove: (id: string) => void) => {
  const li = document.createElement('li');
  const text = document.createElement('span');
  text.textContent = `${workout.date} · ${typeLabel(workout.type)} · ${workout.minutes} min`;
  const button = document.createElement('button');
  button.textContent = 'Ta bort';
  button.addEventListener('click', () => onRemove(workout.id));
  li.append(text, button);
  return li;
};

export const renderSummary = (element: HTMLElement, total: number, longest: Workout | null) => {
  element.textContent = longest
    ? `Totalt ${total} minuter. Längsta passet: ${longest.minutes} min ${typeLabel(longest.type).toLowerCase()}.`
    : 'Inga pass ännu.';
};
