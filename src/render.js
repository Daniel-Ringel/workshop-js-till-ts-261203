// Skapar elementen. Vet ingenting om localStorage.
import { typeLabel } from './workouts.js';

export const renderWorkout = (workout, onRemove) => {
  const li = document.createElement('li');
  const text = document.createElement('span');
  text.textContent = `${workout.date} · ${typeLabel(workout.type)} · ${workout.minutes} min`;
  const button = document.createElement('button');
  button.textContent = 'Ta bort';
  button.addEventListener('click', () => onRemove(workout.id));
  li.append(text, button);
  return li;
};

export const renderSummary = (element, total, longest) => {
  element.textContent = longest
    ? `Totalt ${total} minuter. Längsta passet: ${longest.minutes} min ${typeLabel(longest.type).toLowerCase()}.`
    : 'Inga pass ännu.';
};
