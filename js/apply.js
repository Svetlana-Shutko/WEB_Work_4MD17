import { applyTheme } from './state.js';
import { loadState, showMessage } from './storage.js';

const { state, error } = loadState();
showMessage(error);
applyTheme(state);

// Участник, отвечающий за макеты: здесь будут постер, карточка и выбор layoutId.