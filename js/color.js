import { applyTheme } from './state.js';
import { loadState, showMessage } from './storage.js';

const { state, error } = loadState();
showMessage(error);
applyTheme(state);

// Участник, отвечающий за цвет: здесь будет выбор палитры (paletteId).