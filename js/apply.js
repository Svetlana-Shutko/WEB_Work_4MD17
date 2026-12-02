import { applyTheme, LAYOUTS } from './state.js';
import { loadState, saveState, showMessage } from './storage.js';
import { renderPoster, renderCard } from './mockups.js';

const THREE_D_KEY = 'brandbook-3d-preview';

const { state: initialState, error } = loadState();
let state = initialState;
showMessage(error);
applyTheme(state);

const posterSlot = document.getElementById('poster-slot');
const cardSlot = document.getElementById('card-slot');
const status = document.getElementById('layout-status');
const radios = document.querySelectorAll('input[name="layout"]');
const grid = document.querySelector('.apply-grid');
const effect3d = document.getElementById('effect-3d');

function load3dPref() {
  try {
    return localStorage.getItem(THREE_D_KEY) === '1';
  } catch {
    return false;
  }
}

function save3dPref(on) {
  try {
    localStorage.setItem(THREE_D_KEY, on ? '1' : '0');
  } catch {
    // Хранилище недоступно — эффект работает, но не сохраняется
  }
}

function apply3d() {
  grid.classList.toggle('is-3d', effect3d.checked);
}

function render() {
  posterSlot.replaceChildren(renderPoster(state));
  cardSlot.replaceChildren(renderCard(state));

  const current = LAYOUTS.find((l) => l.id === state.layoutId) ?? LAYOUTS[0];
  status.textContent = `Выбрана композиция: ${current.name}`;

  for (const radio of radios) {
    radio.checked = radio.value === state.layoutId;
  }

  apply3d();
}

for (const radio of radios) {
  radio.addEventListener('change', () => {
    state = { ...state, layoutId: radio.value };
    showMessage(saveState(state));
    applyTheme(state);
    render();
  });
}

effect3d.checked = load3dPref();
effect3d.addEventListener('change', () => {
  save3dPref(effect3d.checked);
  apply3d();
});

render();
