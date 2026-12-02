import { getPalette, getFont } from './state.js';

const LAYOUT_CLASSES = {
  centered: 'layout-centered',
  left: 'layout-left',
};

function layoutClass(layoutId) {
  return LAYOUT_CLASSES[layoutId] ?? LAYOUT_CLASSES.centered;
}

function textOr(value, fallback) {
  const trimmed = (value ?? '').trim();
  return trimmed || fallback;
}

export function renderPoster(state) {
  const palette = getPalette(state.paletteId);
  const font = getFont(state.fontId);

  const article = document.createElement('article');
  article.className = `poster ${layoutClass(state.layoutId)}`;
  article.setAttribute('aria-label', 'Постер бренда');

  const name = document.createElement('h2');
  name.className = 'poster__name';
  name.textContent = textOr(state.name, 'Название не задано');

  const slogan = document.createElement('p');
  slogan.className = 'poster__slogan';
  slogan.textContent = textOr(state.slogan, 'Слоган не задан');

  const meta = document.createElement('div');
  meta.className = 'poster__meta';

  const paletteLabel = document.createElement('span');
  paletteLabel.textContent = `Палитра: ${palette.name}`;

  const fontLabel = document.createElement('span');
  fontLabel.textContent = `Шрифт: ${font.name}`;

  meta.append(paletteLabel, fontLabel);
  article.append(name, slogan, meta);
  return article;
}

export function renderCard(state) {
  const palette = getPalette(state.paletteId);
  const font = getFont(state.fontId);

  const article = document.createElement('article');
  article.className = `card ${layoutClass(state.layoutId)}`;
  article.setAttribute('aria-label', 'Карточка для соцсетей');

  const name = document.createElement('h3');
  name.className = 'card__name';
  name.textContent = textOr(state.name, 'Название не задано');

  const slogan = document.createElement('p');
  slogan.className = 'card__slogan';
  slogan.textContent = textOr(state.slogan, 'Слоган не задан');

  const meta = document.createElement('span');
  meta.className = 'card__meta';
  meta.textContent = `Палитра: ${palette.name} · Шрифт: ${font.name}`;

  article.append(name, slogan, meta);
  return article;
}
