import { STORAGE_KEY, getDefaultState } from './state.js';

// Возвращает { state, error }. При ошибке показывает демоданные и текст ошибки.
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: getDefaultState(), error: null };
    }
    const saved = JSON.parse(raw);
    if (typeof saved !== 'object' || saved === null) {
      throw new Error('Черновик повреждён');
    }
    return { state: { ...getDefaultState(), ...saved }, error: null };
  } catch (e) {
    return {
      state: getDefaultState(),
      error: 'Не удалось прочитать сохранённый черновик. Показаны демонстрационные данные.',
    };
  }
}

// Возвращает текст ошибки или null, если сохранение прошло.
export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return null;
  } catch (e) {
    return 'Не удалось сохранить черновик. Изменения сохранятся только до обновления страницы.';
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // Хранилище недоступно: просто возвращаем демоданные
  }
  return getDefaultState();
}

// Показывает сообщение в элементе #storage-message, если он есть на странице.
export function showMessage(text) {
  const box = document.querySelector('#storage-message');
  if (!box) return;
  box.textContent = text ?? '';
  box.hidden = !text;
}