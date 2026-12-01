import { applyTheme, getFont, FONTS, DEFAULT_STATE } from './state.js';
import { loadState, saveState, showMessage } from './storage.js';

const { state: initialState, error } = loadState();
let state = initialState;
showMessage(error);

const previewInput = document.querySelector('#preview-text');
const previewCount = document.querySelector('#preview-count');
const previewError = document.querySelector('#preview-error');
const fontOptions = document.querySelector('#font-options');
const fontSizeInput = document.querySelector('#font-size');
const fontSizeOutput = document.querySelector('#font-size-output');
const fontWeightInput = document.querySelector('#font-weight');
const sampleMain = document.querySelector('#type-sample-main');
const sampleSlogan = document.querySelector('#type-sample-slogan');
const sampleBody = document.querySelector('#type-sample-body');
const caption = document.querySelector('#type-caption');

function updateThemeAndStorage() {
  showMessage(saveState(state));
  applyTheme(state);
}

function updatePreview() {
  const hasText = Boolean(state.previewText.trim());
  sampleMain.textContent = hasText ? state.previewText : DEFAULT_STATE.previewText;
  sampleSlogan.textContent = state.slogan;
  sampleBody.textContent = state.audience;
  previewError.hidden = hasText;
  previewCount.textContent = `${previewInput.value.length} / 120`;
  fontSizeOutput.textContent = `${state.fontSize} px`;
  const font = getFont(state.fontId);
  caption.textContent = `Шрифт: ${font.name}, насыщенность ${state.fontWeight}, размер ${state.fontSize} px`;
}

function renderFontOptions() {
  fontOptions.replaceChildren();
  FONTS.forEach((font) => {
    const label = document.createElement('label');
    label.className = 'type-font-option';
    label.htmlFor = `font-${font.id}`;

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'font-family';
    radio.id = `font-${font.id}`;
    radio.value = font.id;
    radio.checked = state.fontId === font.id;
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      state = { ...state, fontId: radio.value };
      updateThemeAndStorage();
      updatePreview();
    });

    const details = document.createElement('span');
    const name = document.createElement('span');
    name.className = 'type-font-name';
    name.textContent = font.name;
    const description = document.createElement('span');
    description.className = 'type-font-description';
    description.textContent = font.id === 'lora' ? 'С засечками, для заголовков' : 'Без засечек, для текста и подписей';
    const license = document.createElement('span');
    license.className = 'type-license';
    license.textContent = `Лицензия: ${font.license}`;
    const specimen = document.createElement('span');
    specimen.className = 'type-font-sample';
    specimen.textContent = 'Аа Бб Вв Глина';
    specimen.style.fontFamily = font.family;
    details.append(name, description, license, specimen);
    label.append(radio, details);
    fontOptions.append(label);
  });
}

previewInput.value = state.previewText;
fontSizeInput.value = String(state.fontSize);
fontWeightInput.value = String(state.fontWeight);
applyTheme(state);
updateThemeAndStorage();
renderFontOptions();
updatePreview();

previewInput.addEventListener('input', () => {
  state = { ...state, previewText: previewInput.value };
  updateThemeAndStorage();
  updatePreview();
});

fontSizeInput.addEventListener('input', () => {
  state = { ...state, fontSize: Number(fontSizeInput.value) };
  updateThemeAndStorage();
  updatePreview();
});

fontWeightInput.addEventListener('change', () => {
  state = { ...state, fontWeight: Number(fontWeightInput.value) };
  updateThemeAndStorage();
  updatePreview();
});
