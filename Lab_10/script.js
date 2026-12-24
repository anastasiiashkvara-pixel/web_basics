const texts = {
  uk: {
    title: 'Твоя музика на будь-якій платформі',
    subtitle: 'Переносьте плейлисти між музичними сервісами без ручної роботи.',
    urlLabel: 'Посилання на плейлист', from: 'Звідки', to: 'Куди', check: 'Перевірити плейлист',
    demo: 'Демо-форма: Макет, я нічо не вмію підключати.',
    same: 'Оберіть дві різні платформи.',
    ready: 'Демо: дані прийнято. Реальне перенесення ще не підключено.',
    step1: '1. Вставте посилання', step1Text: 'Скопіюйте адресу плейлиста.',
    step2: '2. Оберіть платформи', step2Text: 'Вкажіть, звідки й куди перенести треки.',
    step3: '3. Слухайте', step3Text: 'Перевірте результат і вмикайте музику.',
    footer: 'Студентський концепт вебсервісу · 2026'
  },
  en: {
    title: 'Your music on any platform',
    subtitle: 'Move playlists between music services without manual work.',
    urlLabel: 'Playlist link', from: 'From', to: 'To', check: 'Check playlist',
    demo: 'Demo form: Maket , Roman Buchuk is THE real legend.',
    same: 'Choose two different platforms.',
    ready: 'Demo: details accepted. Real transfer is not connected yet.',
    step1: '1. Paste a link', step1Text: 'Copy the playlist address.',
    step2: '2. Choose platforms', step2Text: 'Pick where the tracks come from and go to.',
    step3: '3. Listen', step3Text: 'Check the result and press play.',
    footer: 'Student web service concept · 2026'
  }
};

const root = document.documentElement;
const langButton = document.querySelector('#lang-toggle');
const themeButton = document.querySelector('#theme-toggle');
const message = document.querySelector('#message');

function setLanguage(lang) {
  root.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = texts[lang][element.dataset.i18n];
  });
  langButton.textContent = lang === 'uk' ? 'EN' : 'UA';
  langButton.setAttribute('aria-label', lang === 'uk' ? 'Switch to English' : 'Перейти на українську');
  themeButton.setAttribute('aria-label', lang === 'uk' ? 'Змінити тему' : 'Change theme');
  localStorage.setItem('lang', lang);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

langButton.addEventListener('click', () => setLanguage(root.lang === 'uk' ? 'en' : 'uk'));
themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

document.querySelector('#demo-form').addEventListener('submit', event => {
  event.preventDefault();
  const same = document.querySelector('#source').value === document.querySelector('#target').value;
  message.dataset.i18n = same ? 'same' : 'ready';
  message.textContent = texts[root.lang][message.dataset.i18n];
});

setTheme(localStorage.getItem('theme') || 'dark');
setLanguage(localStorage.getItem('lang') || 'uk');