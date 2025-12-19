// js/components/inventoryPage.js
import { loadItems, saveItems } from '../storage.js';
import { createPreloader } from './preloader.js';

export function renderInventoryPage() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const title = document.createElement('h1');
  title.innerText = 'Склад';

  const addBtn = document.createElement('button');
  addBtn.innerText = 'Добавить запись';
  addBtn.onclick = () => loadAddPage();

  const table = document.createElement('table');
  table.innerHTML = `
    <thead>
      <tr>
        <th data-sort="name">Название</th>
        <th data-sort="shelf">Полка</th>
        <th data-sort="weight">Вес</th>
        <th data-sort="storageTime">Время хранения</th>
        <th>Действия</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector('tbody');

  // Загружаем и сортируем записи
  let items = loadItems();
  let currentSort = { field: null, ascending: true };

  function renderRows() {
    tbody.innerHTML = '';
    for (const item of items) {
      const tr = document.createElement('tr');

      tr.innerHTML = `
        <td>${item.name}</td>
        <td>${item.shelf}</td>
        <td>${item.weight}</td>
        <td>${item.storageTime}</td>
        <td><button data-id="${item.id}">Удалить</button></td>
      `;
      // callback удаления
      tr.querySelector('button').onclick = () => {
        items = items.filter(i => i.id !== item.id);
        saveItems(items);
        renderRows();
      };
      tbody.appendChild(tr);
    }
  }

  // Обработка сортировки
  table.querySelectorAll('th[data-sort]').forEach(th => {
    th.style.cursor = 'pointer';
    th.onclick = () => {
      const field = th.dataset.sort;
      if (currentSort.field === field) {
        currentSort.ascending = !currentSort.ascending;
      } else {
        currentSort.field = field;
        currentSort.ascending = true;
      }
      items.sort((a, b) => {
        if (a[field] > b[field]) return currentSort.ascending ? 1 : -1;
        if (a[field] < b[field]) return currentSort.ascending ? -1 : 1;
        return 0;
      });
      renderRows();
    };
  });

  renderRows();

  app.appendChild(title);
  app.appendChild(addBtn);
  app.appendChild(table);
}

// Загрузка страницы «Добавить запись»
export function loadAddPage() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const title = document.createElement('h1');
  title.innerText = 'Добавить запись';

  const form = document.createElement('form');

  // Создаем поля формы
  form.innerHTML = `
    <label>
      Название:
      <input type="text" name="name" required />
    </label><br/>
    <label>
      Полка:
      <input type="text" name="shelf" required />
    </label><br/>
    <label>
      Вес:
      <input type="number" name="weight" min="0" required />
    </label><br/>
    <label>
      Время хранения:
      <input type="text" name="storageTime" required />
    </label><br/>
    <button type="submit">Добавить</button>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    // валидация
    const name = formData.get('name').trim();
    const shelf = formData.get('shelf').trim();
    const weight = parseFloat(formData.get('weight'));
    const storageTime = formData.get('storageTime').trim();

    if (!name || !shelf || isNaN(weight) || weight < 0 || !storageTime) {
      alert('Пожалуйста, заполняйте все поля корректно.');
      return;
    }

    const newItem = {
      id: Date.now(),
      name,
      shelf,
      weight,
      storageTime
    };

    const items = loadItems();
    items.push(newItem);
    saveItems(items);
    loadInventoryPage();
  };

  app.appendChild(title);
  app.appendChild(form);
}