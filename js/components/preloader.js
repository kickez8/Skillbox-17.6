// js/components/preloader.js
export function createPreloader() {
  const loader = document.createElement('div');
  loader.className = 'preloader';
  loader.innerText = 'Загрузка...';
  return loader;
}