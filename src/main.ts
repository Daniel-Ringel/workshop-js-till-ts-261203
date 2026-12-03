// Startpunkten: hittar elementen, håller listan och kopplar ihop allt.
import './style.css';
import {
  addWorkout,
  createWorkout,
  filterByType,
  longestWorkout,
  removeWorkout,
  totalMinutes,
} from './workouts.ts';
import { renderSummary, renderWorkout } from './render.ts';
import type { Workout, WorkoutType } from './types.ts';

const form = document.querySelector<HTMLFormElement>('#workout-form');
const typeInput = document.querySelector<HTMLSelectElement>('#type');
const minutesInput = document.querySelector<HTMLInputElement>('#minutes');
const dateInput = document.querySelector<HTMLInputElement>('#date');
const filter = document.querySelector<HTMLSelectElement>('#filter');
const list = document.querySelector<HTMLUListElement>('#workout-list');
const summary = document.querySelector<HTMLDivElement>('#summary');

if (!form || !typeInput || !minutesInput || !dateInput || !filter || !list || !summary) {
  throw new Error('Hittade inte alla element');
}

let workouts: Workout[] = [];

const update = () => {
  const visible = filterByType(workouts, filter.value as WorkoutType | 'all');
  list.replaceChildren(...visible.map((workout) => renderWorkout(workout, remove)));
  renderSummary(summary, totalMinutes(visible), longestWorkout(visible));
};

const remove = (id: string) => {
  workouts = removeWorkout(workouts, id);
  update();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const workout = createWorkout(typeInput.value as WorkoutType, parseInt(minutesInput.value), dateInput.value);
  workouts = addWorkout(workouts, workout);
  form.reset();
  update();
});

filter.addEventListener('change', update);

update();
