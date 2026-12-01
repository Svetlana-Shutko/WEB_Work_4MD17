import { PALETTES, applyTheme } from './state.js';
import { loadState, saveState, showMessage } from './storage.js';

let { state, error } = loadState();
showMessage(error);

const descriptions = {
  kiln: 'Тёплая, тактильная основа, напоминающая о глине, бумаге и естественном свете мастерской.',
  'night-kiln': 'Глубокий оттенок вечерней мастерской. Тёплый акцент напоминает о свете печи в сумерках.',
  sage: 'Спокойная природная гамма — про баланс, неспешность и повседневные ритуалы.'
};

const choices = [...document.querySelectorAll('[data-palette]')];
const swatchesRoot = document.getElementById('swatches');

function renderSwatches(palette) {
  const items = [
    ['Фон', palette.bg],
    ['Текст', palette.text],
    ['Акцент', palette.accent],
    ['Текст кнопки', palette.buttonText]
  ];
  swatchesRoot.innerHTML = '';
  for (const [label, value] of items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'swatch';
    button.dataset.color = value;
    button.innerHTML = '<span class="swatch-color"></span><span class="swatch-label"></span><code></code><span class="copy-hint">Копировать</span>';
    button.querySelector('.swatch-color').style.background = value;
    button.querySelector('.swatch-label').textContent = label;
    button.querySelector('code').textContent = value;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(value);
        button.classList.add('copied');
        button.querySelector('.copy-hint').textContent = 'Скопировано ✓';
        window.setTimeout(() => {
          button.classList.remove('copied');
          button.querySelector('.copy-hint').textContent = 'Копировать';
        }, 1400);
      } catch {
        button.querySelector('.copy-hint').textContent = value;
      }
    });
    swatchesRoot.append(button);
  }
}

function render() {
  const active = PALETTES.find((palette) => palette.id === state.paletteId) ?? PALETTES[0];
  applyTheme(state);
  document.getElementById('active-palette-name').textContent = active.name;
  document.getElementById('active-palette-description').textContent = descriptions[active.id];
  document.getElementById('contrast-value').textContent = active.contrast;
  choices.forEach((choice) => {
    const selected = choice.dataset.palette === active.id;
    choice.setAttribute('aria-pressed', String(selected));
    choice.classList.toggle('is-active', selected);
  });
  renderSwatches(active);
}

choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    state = { ...state, paletteId: choice.dataset.palette };
    showMessage(saveState(state));
    render();
  });
});

render();
