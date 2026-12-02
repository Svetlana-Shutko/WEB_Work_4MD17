// Общие данные проекта. Не меняйте ID без согласования в чате команды.

export const STORAGE_KEY = 'brandbook-draft';

export const PALETTES = [
  { id: 'kiln', name: 'Обжиг', bg: '#F6EFE6', text: '#2B2118', accent: '#A34A25', buttonText: '#F6EFE6', contrast: '13,8:1' },
  { id: 'night-kiln', name: 'Ночная печь', bg: '#1F2A2E', text: '#F2EDE4', accent: '#E0A96D', buttonText: '#1F2A2E', contrast: '12,6:1' },
  { id: 'sage', name: 'Шалфей', bg: '#E9EEE6', text: '#1E2B24', accent: '#4F6F52', buttonText: '#E9EEE6', contrast: '12,5:1' },
];

export const FONTS = [
  { id: 'lora', name: 'Lora', family: "'Lora', Georgia, serif", license: 'SIL OFL 1.1' },
  { id: 'manrope', name: 'Manrope', family: "'Manrope', Arial, sans-serif", license: 'SIL OFL 1.1' },
];

export const LAYOUTS = [
  { id: 'centered', name: 'По центру' },
  { id: 'left', name: 'По левому краю' },
];

export const DEFAULT_STATE = {
  name: 'Обжиг',
  slogan: 'Тепло, которое держишь в руках',
  audience: 'Горожане 25–45 лет, которые ценят вещи с историей, любят готовить и пить чай дома, ищут подарок или занятие для себя',
  goal: 'Записаться на мастер-класс и заказать посуду',
  character: 'Тёплый, спокойный, честный',
  paletteId: 'kiln',
  fontId: 'lora',
  fontSize: 32,
  fontWeight: 600,
  layoutId: 'centered',
  previewText: 'Глина помнит руки мастера',
};

export function getDefaultState() {
  return { ...DEFAULT_STATE };
}

export function getPalette(id) {
  return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
}

export function getFont(id) {
  return FONTS.find((f) => f.id === id) ?? FONTS[0];
}

// Применяет палитру ко всей странице, а параметры шрифта только к образцам и макетам.
export function applyTheme(state) {
  const palette = getPalette(state.paletteId);
  const font = getFont(state.fontId);
  const root = document.documentElement.style;

  root.setProperty('--bg', palette.bg);
  root.setProperty('--text', palette.text);
  root.setProperty('--accent', palette.accent);
  root.setProperty('--button-text', palette.buttonText);

  root.setProperty('--brand-font', font.family);
  root.setProperty('--brand-size', `${state.fontSize}px`);
  root.setProperty('--brand-weight', String(state.fontWeight));
}