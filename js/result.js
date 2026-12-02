import { DEFAULT_STATE, LAYOUTS, applyTheme, getFont, getPalette } from './state.js';
import { loadState, resetState, showMessage } from './storage.js';
import { renderPoster, renderCard } from './mockups.js';

const { state: initialState, error } = loadState();
let state = initialState;
showMessage(error);

// Возвращает значение или подсказку, если поле пустоеы
function textOr(value, fallback) {
  const trimmed = String(value ?? '').trim();
  return trimmed || fallback;
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function renderBrief() {
  setText('cover-name', textOr(state.name, 'Название не задано'));
  setText('cover-slogan', textOr(state.slogan, 'Слоган не задан'));
  setText('out-name', textOr(state.name, 'Не заполнено'));
  setText('out-slogan', textOr(state.slogan, 'Не заполнено'));
  setText('out-audience', textOr(state.audience, 'Не заполнено'));
  setText('out-goal', textOr(state.goal, 'Не заполнено'));
  setText('out-character', textOr(state.character, 'Не заполнено'));
}

function createSwatch(label, hex) {
  const item = document.createElement('li');
  item.className = 'result-swatch';

  const color = document.createElement('span');
  color.className = 'result-swatch-color';
  color.setAttribute('aria-hidden', 'true');
  color.style.backgroundColor = hex;

  const name = document.createElement('span');
  name.className = 'result-swatch-name';
  name.textContent = label;

  const code = document.createElement('code');
  code.textContent = hex;

  item.append(color, name, code);
  return item;
}

function renderPalette() {
  const palette = getPalette(state.paletteId);
  setText('out-palette-name', palette.name);
  setText('out-palette-contrast', palette.contrast);
  document.getElementById('out-swatches').replaceChildren(
    createSwatch('Фон', palette.bg),
    createSwatch('Текст', palette.text),
    createSwatch('Акцент', palette.accent),
  );
}

function renderFont() {
  const font = getFont(state.fontId);
  setText('out-font-name', font.name);
  setText('out-font-license', font.license);
  setText('out-font-sample', textOr(state.previewText, DEFAULT_STATE.previewText));
  setText('out-font-params', `Размер: ${state.fontSize} px. Насыщенность: ${state.fontWeight}.`);
}

function renderLayouts() {
  const layout = LAYOUTS.find((l) => l.id === state.layoutId) ?? LAYOUTS[0];
  setText('out-layout-name', layout.name);
  document.getElementById('poster-slot').replaceChildren(renderPoster(state));
  document.getElementById('card-slot').replaceChildren(renderCard(state));
}

function render() {
  applyTheme(state);
  renderBrief();
  renderPalette();
  renderFont();
  renderLayouts();
}

document.getElementById('print-btn').addEventListener('click', () => window.print());

document.getElementById('reset-btn').addEventListener('click', () => {
  state = resetState();
  showMessage(null);
  setText('result-status', 'Демонстрационные данные восстановлены.');
  render();
});

render();