// js/main.js
import { renderInventoryPage, loadAddPage } from '.inventoryPage.js';

const app = document.getElementById('app');

async function loadPageWithPreloader(renderFunction) {
  const preloader = createPreloader();
  app.innerHTML = '';
  app.appendChild(preloader);
  // имитация задержки (если нужно)
  await new Promise(res => setTimeout(res, 300));
  renderFunction();
}

function loadInventoryPage() {
  loadPageWithPreloader(renderInventoryPage);
}

function loadAddPage() {
  loadPageWithPreloader(loadAddPage);
}

// Изначально — страница «Склад»
loadInventoryPage();