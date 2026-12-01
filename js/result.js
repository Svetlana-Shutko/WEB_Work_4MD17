import { applyTheme } from './state.js';
import { loadState, showMessage } from './storage.js';

const { state, error } = loadState();
showMessage(error);
applyTheme(state);

document.getElementById('result-name').textContent = state.name;
document.getElementById('result-slogan').textContent = state.slogan;
document.getElementById('print-btn').addEventListener('click', () => window.print());