// Startpunkten: hittar elementen, håller listan och kopplar ihop allt.
import './style.css';
import {
  addWorkout,
  createWorkout,
  filterByType,
  longestWorkout,
  removeWorkout,
  totalMinutes,
} from './workouts.js';
import { loadWorkouts, saveWorkouts } from './storage.js';
import { renderSummary, renderWorkout } from './render.js';

const form = document.querySelector('#workout-form');
const typeInput = document.querySelector('#type');
const minutesInput = document.querySelector('#minutes');
const dateInput = document.querySelector('#date');
const filter = document.querySelector('#filter');
const list = document.querySelector('#workout-list');
const summary = document.querySelector('#summary');

let workouts = loadWorkouts();

const update = () => {
  saveWorkouts(workouts);
  const visible = filterByType(workouts, filter.value);
  list.replaceChildren(...visible.map((workout) => renderWorkout(workout, remove)));
  renderSummary(summary, totalMinutes(visible), longestWorkout(visible));
};

const remove = (id) => {
  workouts = removeWorkout(workouts, id);
  update();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const workout = createWorkout(typeInput.value, minutesInput.value, dateInput.value);
  workouts = addWorkout(workouts, workout);
  form.reset();
  update();
});

filter.addEventListener('change', update);

update();
