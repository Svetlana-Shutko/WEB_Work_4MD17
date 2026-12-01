import { applyTheme } from './state.js';
import { loadState, saveState, resetState, showMessage } from './storage.js';

const form = document.getElementById('brief-form');
const textFields = ['name', 'slogan', 'audience', 'goal', 'character'];
const requiredFields = ['name', 'slogan'];

const { state: initialState, error } = loadState();
let state = initialState;
showMessage(error);

function render() {
  applyTheme(state);
  document.getElementById('brand-title').textContent = state.name || 'Название не задано';
  document.getElementById('slogan-preview').textContent = state.slogan;
}

function validate(field) {
  const input = document.getElementById(field);
  const errorEl = document.getElementById(`${field}-error`);
  const isEmpty = !state[field].trim();
  errorEl.hidden = !isEmpty;
  input.setAttribute('aria-invalid', String(isEmpty));
  return !isEmpty;
}

// Заполняем поля сохранёнными значениями и подписываемся на изменения
for (const field of textFields) {
  const input = document.getElementById(field);
  input.value = state[field] ?? '';

  input.addEventListener('input', () => {
    state = { ...state, [field]: input.value };
    showMessage(saveState(state));
    render();
  });

  if (requiredFields.includes(field)) {
    input.addEventListener('blur', () => validate(field));
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of requiredFields) {
    if (!validate(field) && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    document.getElementById(firstInvalid).focus();
  }
});

document.getElementById('reset').addEventListener('click', () => {
  state = resetState();
  for (const field of textFields) {
    document.getElementById(field).value = state[field];
  }
  for (const field of requiredFields) {
    document.getElementById(`${field}-error`).hidden = true;
    document.getElementById(field).setAttribute('aria-invalid', 'false');
  }
  showMessage(null);
  render();
});

render();