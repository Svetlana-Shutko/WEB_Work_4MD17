import { applyTheme } from './state.js';
import { loadState, showMessage } from './storage.js';

// Бриф фиксированный: посетитель знакомится с утверждённой платформой бренда,
// но не редактирует исходные формулировки.
const { state, error } = loadState();
showMessage(error);
applyTheme(state);
