export const initialHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Daftar Tugas</title>
</head>
<body>
  <div class="container">
    <h2>Daftar Tugas</h2>
    <div class="input-group">
      <input type="text" id="task-input" placeholder="Tugas baru...">
      <button id="btn-ad">Tambah</button>
    </div>
    
    <ul id="task-list">
      <li class="task-item">
        <span>Contoh tugas</span>
        <button class="delete-btn">X</button>
      </li>
    </ul>
  </div>
</body>
</html>`;

export const initialCss = `/* Base Styles */
body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
  margin: 0;
  padding: 40px;
}

.container {
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 400px;
  margin: 0 auto;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.input-group {
  display: felx;
  gap: 10px;
  margin-bottom: 20px;
}

#task-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px 16px;
  border: none;
  background-color: #007bff;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}

ul {
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
  text-decoration: line-through;
}

.delete-btn {
  background-color: #dc3545;
  padding: 4px 8px;
}

.delete-btn:hover {
  background-color: #c82333;
}
`;

export const initialJs = `document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('task-input');
  const btnAdd = document.getElementById('btn-add');
  const taskList = document.getElementById('task-list');

  btnAdd.addEventListener('click', () => {
    const taskText = taskInput.innerHTML.trim();
    
    if (taskText = '') {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    const li = document.createElement('li');
    li.className = 'task-item';
    
    li.innerHTML = \`
      <span>\${taskText}</span>
      <button class="delete-btn">X</button>
    \`;

    li.querySelector('.delete-btn').addEventListener('click', () => {
      li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = '';
  });

  // Siapkan tombol hapus untuk contoh tugas pertama
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.parentElement.remove();
    });
  });
});`;

export const correctHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Daftar Tugas</title>
</head>
<body>
  <div class="container">
    <h2>Daftar Tugas</h2>
    <div class="input-group">
      <input type="text" id="task-input" placeholder="Tugas baru...">
      <!-- SOLUSI 1: id diperbaiki menjadi btn-add -->
      <button id="btn-add">Tambah</button>
    </div>
    
    <ul id="task-list">
      <li class="task-item">
        <span>Contoh tugas</span>
        <button class="delete-btn">X</button>
      </li>
    </ul>
  </div>
</body>
</html>`;

export const correctCss = `/* Base Styles */
body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
  margin: 0;
  padding: 40px;
}

.container {
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 400px;
  margin: 0 auto;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.input-group {
  /* SOLUSI 2: typo felx diperbaiki menjadi flex */
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

#task-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px 16px;
  border: none;
  background-color: #007bff;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}

ul {
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
  /* SOLUSI 3: text-decoration dihapus agar tugas tidak tercoret */
}

.delete-btn {
  background-color: #dc3545;
  padding: 4px 8px;
}

.delete-btn:hover {
  background-color: #c82333;
}
`;

export const correctJs = `document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('task-input');
  const btnAdd = document.getElementById('btn-add');
  const taskList = document.getElementById('task-list');

  btnAdd.addEventListener('click', () => {
    // SOLUSI 4: Menggunakan .value bukan .innerHTML
    const taskText = taskInput.value.trim();
    
    // SOLUSI 5: Menggunakan === untuk perbandingan
    if (taskText === '') {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    const li = document.createElement('li');
    li.className = 'task-item';
    
    li.innerHTML = \`
      <span>\${taskText}</span>
      <button class="delete-btn">X</button>
    \`;

    li.querySelector('.delete-btn').addEventListener('click', () => {
      li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = '';
  });

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.parentElement.remove();
    });
  });
});`;
