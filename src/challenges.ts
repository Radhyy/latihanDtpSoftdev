export interface Challenge {
  id: number;
  title: string;
  description: string;
  initialHtml: string;
  initialCss: string;
  initialJs: string;
  correctHtml: string;
  correctCss: string;
  correctJs: string;
  hints: string[];
  solutionExplanation: {
    html: string;
    css: string;
    js: string;
  };
  checkAnswers: (html: string, css: string, js: string) => string[];
}

export const challenges: Challenge[] = [
  {
    id: 1,
    title: "Task List Ber-bug",
    description: "Aplikasi Task List ini tidak bisa menambahkan tugas baru, layoutnya berantakan, dan semua tugas tercoret dari awal.",
    initialHtml: `<!DOCTYPE html>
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
</html>`,
    initialCss: `/* Base Styles */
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
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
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

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.parentElement.remove();
    });
  });
});`,
    correctHtml: `<!DOCTYPE html>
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
</html>`,
    correctCss: `/* Base Styles */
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
}

.delete-btn {
  background-color: #dc3545;
  padding: 4px 8px;
}

.delete-btn:hover {
  background-color: #c82333;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('task-input');
  const btnAdd = document.getElementById('btn-add');
  const taskList = document.getElementById('task-list');

  btnAdd.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    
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
});`,
    hints: [
      "Coba periksa file HTML. Kenapa Javascript tidak bisa menemukan tombol tambah? Coba samakan id di HTML dengan yang dicari di JS.",
      "Beralih ke CSS. Apakah ada penulisan 'display' yang salah ketik (typo) di kelas .input-group?",
      "Masih di CSS. Kenapa semua daftar tugas ada coretannya (line-through) padahal belum selesai?",
      "Coba cek file JavaScript. Apakah '.innerHTML' adalah cara yang benar untuk mengambil teks ketikan dari sebuah kotak <input>?",
      "Di JavaScript juga, perhatikan blok if (taskText = ''). Bukankah '=' tunggal itu untuk mengisi variabel? Operator apa yang seharusnya dipakai untuk mengecek kesamaan?"
    ],
    solutionExplanation: {
      html: `Tombol <button> memiliki id="btn-ad" (salah ketik). Seharusnya id="btn-add" agar bisa ditemukan oleh JavaScript melalui getElementById.`,
      css: `1. Properti display pada .input-group tertulis felx (salah ketik). Seharusnya flex.\n2. text-decoration: line-through; seharusnya tidak diletakkan pada base class .task-item, karena membuat teks tercoret sejak awal.`,
      js: `1. Menggunakan .innerHTML pada elemen input adalah salah. Kita harus menggunakan .value untuk mengambil teks yang diketikkan pengguna.\n2. Pemeriksaan if menggunakan if (taskText = '') merupakan operasi assignment. Kita harus menggunakan === atau == untuk mengecek kesamaan kondisi.`
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (html.includes('id="btn-ad"')) errors.push("HTML: id tombol tambah masih 'btn-ad', seharusnya 'btn-add'.");
      if (css.includes('display: felx') || css.includes('display:felx')) errors.push("CSS: Properti display pada .input-group masih 'felx', seharusnya 'flex'.");
      if (css.includes('text-decoration: line-through') || css.includes('text-decoration:line-through')) errors.push("CSS: Jangan menaruh 'text-decoration: line-through' di .task-item karena akan membuat semua tugas tercoret secara permanen.");
      if (js.includes('taskInput.innerHTML')) errors.push("JavaScript: Mengambil input pengguna dengan '.innerHTML' tidak tepat. Gunakan properti '.value' untuk elemen input.");
      if (js.includes("taskText = ''") || js.includes('taskText = ""')) errors.push("JavaScript: Operator '=' tunggal pada blok if() itu salah karena '=' untuk memasukkan nilai, bukan membandingkan. Gunakan '==='.");
      return errors;
    }
  },
  {
    id: 2,
    title: "Counter App Bermasalah",
    description: "Aplikasi Counter ini tujuannya menghitung angka saat tombol + ditekan, dan mengurangi saat - ditekan (tidak boleh minus). Tapi sekarang angkanya tidak terlihat dan tidak mau bertambah!",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Counter App</title>
</head>
<body>
  <div class="counter-box">
    <h1>Counter</h1>
    <!-- Tombol minus -->
    <botton id="btn-minus">-</botton>
    <span id="counter-value">0</span>
    <!-- Tombol plus -->
    <botton id="btn-plus">+</botton>
  </div>
</body>
</html>`,
    initialCss: `body {
  font-family: Arial, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background-color: #2c3e50;
}

.counter-box {
  background-color: white;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

#counter-value {
  font-size: 3rem;
  margin: 0 20px;
  font-weight: bold;
  /* Warnanya kok aneh? */
  color: white;
}

button {
  font-size: 1.5rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background-color: #3498db;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #2980b9;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  let count = 0;
  // Kesalahan penulisan metode?
  const valueDisplay = document.getElementByName('counter-value')[0];
  const btnPlus = document.getElementById('btn-plus');
  const btnMinus = document.getElementById('btn-minus');

  btnPlus.addEventListener('click', () => {
    // Variabel count ditambah tapi...
    count + 1;
    valueDisplay.textContent = count;
  });

  btnMinus.addEventListener('click', () => {
    if (count > 0) {
      count--;
      // Kok tidak tampil di layar?
    }
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Counter App</title>
</head>
<body>
  <div class="counter-box">
    <h1>Counter</h1>
    <button id="btn-minus">-</button>
    <span id="counter-value">0</span>
    <button id="btn-plus">+</button>
  </div>
</body>
</html>`,
    correctCss: `body {
  font-family: Arial, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background-color: #2c3e50;
}

.counter-box {
  background-color: white;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

#counter-value {
  font-size: 3rem;
  margin: 0 20px;
  font-weight: bold;
  color: black;
}

button {
  font-size: 1.5rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background-color: #3498db;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #2980b9;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  let count = 0;
  const valueDisplay = document.getElementById('counter-value');
  const btnPlus = document.getElementById('btn-plus');
  const btnMinus = document.getElementById('btn-minus');

  btnPlus.addEventListener('click', () => {
    count++;
    valueDisplay.textContent = count;
  });

  btnMinus.addEventListener('click', () => {
    if (count > 0) {
      count--;
      valueDisplay.textContent = count;
    }
  });
});`,
    hints: [
      "HTML: Coba lihat tag untuk tombolnya, apakah penulisannya sudah benar <button>?",
      "CSS: Background kotaknya putih, tapi kenapa angka counternya tidak kelihatan? Cek properti color pada #counter-value.",
      "JS: Untuk mengambil elemen dengan id, apakah benar menggunakan getElementByName?",
      "JS: Saat menekan tombol plus, variabel count memang ditambah (count + 1), tapi nilainya tidak disimpan kembali ke variabel count. Gunakan count++ atau count = count + 1.",
      "JS: Saat menekan tombol minus, variabelnya sudah berkurang, tapi kenapa layarnya tidak berubah? Pastikan kamu memperbarui textContent di layar!"
    ],
    solutionExplanation: {
      html: "Tag untuk tombol salah ketik menjadi `<botton>`. Seharusnya `<button>`.",
      css: "Warna tulisan angka (`color: white;`) membuatnya menyatu dengan latar belakang putih. Seharusnya diubah menjadi warna gelap, misal `color: black;`.",
      js: "1. Mengambil elemen id harus menggunakan `getElementById`, bukan `getElementByName`.\n2. `count + 1` tidak mengubah nilai `count`. Harus menggunakan `count++` atau `count += 1`.\n3. Pada `btnMinus`, angka di layar belum diperbarui setelah dikurangi. Perlu menambahkan `valueDisplay.textContent = count;`."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (html.includes('<botton')) errors.push("HTML: Penulisan tag tombol masih ada yang '<botton>'. Perbaiki menjadi '<button>'.");
      if (css.includes('color: white;') || css.includes('color:white;')) {
        // Cek apakah di #counter-value
        if (css.indexOf('#counter-value') < css.indexOf('color: white') || css.indexOf('#counter-value') < css.indexOf('color:white')) {
          errors.push("CSS: Warna teks angka masih putih, sehingga tidak terlihat pada background putih. Ubah menjadi hitam atau warna gelap lainnya.");
        }
      }
      if (js.includes('getElementByName')) errors.push("JavaScript: Gunakan 'getElementById' untuk mengambil elemen berdasarkan id, bukan 'getElementByName'.");
      if (js.includes('count + 1;')) errors.push("JavaScript: 'count + 1;' tidak menyimpan hasil penjumlahannya. Gunakan 'count++'.");
      if (js.includes('count--') && !js.substring(js.indexOf('count--')).includes('valueDisplay.textContent')) errors.push("JavaScript: Di bagian tombol minus, nilai di layar (textContent) belum di-update setelah count dikurangi.");
      return errors;
    }
  },
  {
    id: 3,
    title: "Light/Dark Mode Toggler",
    description: "Aplikasi ini seharusnya bisa mengubah tema halaman antara Light Mode dan Dark Mode jika tombol ditekan. Tapi kok tidak jalan sama sekali?",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Theme Toggler</title>
</head>
<body>
  <div class="content">
    <h1>Selamat Datang</h1>
    <p>Klik tombol di bawah untuk mengganti tema layar.</p>
    <!-- Kenapa tombol ini tidak bisa di klik di JS? -->
    <button class="toggle-btn">Ganti Tema</button>
  </div>
</body>
</html>`,
    initialCss: `body {
  font-family: sans-serif;
  transition: background-color 0.3s, color 0.3s;
  /* Tema default (Light) */
  background-color: white;
  color: black;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

/* Class ini akan ditambahkan oleh JS untuk Dark Mode */
.dark-mode {
  /* Typo? */
  backgroud-color: #1a1a1a;
  color: #f1f1f1;
}

.content {
  text-align: center;
}

button {
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  border: 2px solid #555;
  background-color: transparent;
  border-radius: 5px;
  transition: 0.2s;
}

button:hover {
  background-color: #555;
  color: white;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  // Tombolnya menggunakan class, tapi kita pakai getElementById?
  const btn = document.getElementById('toggle-btn');
  const body = document.body;

  // btn-nya null karena salah ambil elemen, sehingga terjadi error
  btn.addEventListener('click', () => {
    // Alih-alih menambahkan class, ini malah menimpa style
    body.style.backgroundColor = 'black';
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Theme Toggler</title>
</head>
<body>
  <div class="content">
    <h1>Selamat Datang</h1>
    <p>Klik tombol di bawah untuk mengganti tema layar.</p>
    <button id="toggle-btn" class="toggle-btn">Ganti Tema</button>
  </div>
</body>
</html>`,
    correctCss: `body {
  font-family: sans-serif;
  transition: background-color 0.3s, color 0.3s;
  background-color: white;
  color: black;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.dark-mode {
  background-color: #1a1a1a;
  color: #f1f1f1;
}

.content {
  text-align: center;
}

button {
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  border: 2px solid #555;
  background-color: transparent;
  border-radius: 5px;
  transition: 0.2s;
}

button:hover {
  background-color: #555;
  color: white;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('toggle-btn');
  const body = document.body;

  btn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
  });
});`,
    hints: [
      "HTML: Di JavaScript, elemen diambil menggunakan id 'toggle-btn', tetapi di HTML tombol tersebut tidak memiliki id.",
      "CSS: Ada typo pada properti background-color di dalam class .dark-mode.",
      "JS: Daripada mengatur 'body.style.backgroundColor = black' yang permanen dan kaku, gunakan 'body.classList.toggle()' untuk memasukkan dan mengeluarkan class 'dark-mode' yang sudah disiapkan di CSS."
    ],
    solutionExplanation: {
      html: "Tambahkan `id=\"toggle-btn\"` pada elemen `<button>` agar cocok dengan pemanggilan di JavaScript.",
      css: "Ubah typo `backgroud-color` menjadi `background-color` pada `.dark-mode`.",
      js: "Ganti manipulasi style langsung (`body.style...`) dengan menggunakan method toggle pada classList, yakni `body.classList.toggle('dark-mode');`."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (!html.includes('id="toggle-btn"')) errors.push("HTML: Tombol belum memiliki atribut id='toggle-btn'.");
      if (css.includes('backgroud-color')) errors.push("CSS: Masih ada typo 'backgroud-color' di .dark-mode.");
      if (js.includes('body.style.backgroundColor')) errors.push("JavaScript: Jangan ubah style secara hardcode. Gunakan metode classList.toggle('dark-mode').");
      if (!js.includes('classList.toggle')) errors.push("JavaScript: Belum menggunakan fitur 'classList.toggle' untuk mengganti mode tema.");
      return errors;
    }
  },
  {
    id: 4,
    title: "Jam Digital Ngelag",
    description: "Jam digital ini tidak berfungsi semestinya. Angkanya terlalu kecil, penulisan tag HTML ada yang nyasar, dan browser jadi sangat berat (ngelag) saat aplikasi dijalankan!",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Jam Digital</title>
</head>
<body>
  <div class="clock-container">
    <!-- Penutup tag-nya salah -->
    <span id="time-display">00:00:00</form>
  </div>
</body>
</html>`,
    initialCss: `body {
  background-color: #111;
  color: #0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  font-family: 'Courier New', Courier, monospace;
}

.clock-container {
  border: 2px solid #0f0;
  padding: 20px 40px;
  border-radius: 10px;
  /* Angkanya terlalu kecil! */
  font-size: 2px;
  box-shadow: 0 0 20px #0f0;
}`,
    initialJs: `function updateTime() {
  const display = document.getElementById('time-display');
  const now = new Date();
  
  // Method getHours, getMinutes, getSeconds kok tidak dipanggil dengan () ?
  let h = now.getHours;
  let m = now.getMinutes;
  let s = now.getSeconds;
  
  display.textContent = \`\${h}:\${m}:\${s}\`;
}

// Terlalu cepat! Interval 1 ms membuat browser kewalahan.
setInterval(updateTime, 1);
updateTime();`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Jam Digital</title>
</head>
<body>
  <div class="clock-container">
    <span id="time-display">00:00:00</span>
  </div>
</body>
</html>`,
    correctCss: `body {
  background-color: #111;
  color: #0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  font-family: 'Courier New', Courier, monospace;
}

.clock-container {
  border: 2px solid #0f0;
  padding: 20px 40px;
  border-radius: 10px;
  font-size: 3rem;
  box-shadow: 0 0 20px #0f0;
}`,
    correctJs: `function updateTime() {
  const display = document.getElementById('time-display');
  const now = new Date();
  
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();
  
  // Optional: add leading zero (tapi tidak diwajibkan untuk lulus checker dasar)
  display.textContent = \`\${h}:\${m}:\${s}\`;
}

setInterval(updateTime, 1000);
updateTime();`,
    hints: [
      "HTML: Tag <span> dibuka dengan <span> tapi malah ditutup dengan </form>. Ganti menjadi </span>.",
      "CSS: Ukuran font 2px itu sekecil debu. Ubah font-size di .clock-container menjadi 3rem atau 48px.",
      "JS: getHours, getMinutes, dan getSeconds adalah sebuah function. Kamu wajib memanggilnya dengan menambahkan tanda kurung ().",
      "JS: setInterval berjalan dalam satuan milidetik. Menjalankannya setiap 1ms (1 per 1000 detik) sangat membebani komputer. Ubah menjadi 1000 agar update setiap 1 detik."
    ],
    solutionExplanation: {
      html: "Tag penutup `</form>` salah. Karena dibuka dengan `<span id=\"time-display\">`, harusnya ditutup dengan `</span>`.",
      css: "Ubah `font-size: 2px;` menjadi ukuran wajar, contoh `font-size: 3rem;`.",
      js: "1. Pemanggilan method Date butuh kurung, misal `now.getHours()`.\n2. Parameter interval pada `setInterval(updateTime, 1)` harus diubah menjadi `1000` ms (1 detik)."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (html.includes('</form>')) errors.push("HTML: Tag penutup <span> masih salah (</form>).");
      if (css.includes('font-size: 2px') || css.includes('font-size:2px')) errors.push("CSS: Ukuran font masih 2px.");
      if (js.includes('getHours;') || js.includes('getMinutes;')) errors.push("JavaScript: Jangan lupa tambahkan kurung () saat memanggil function Date (contoh: getHours()).");
      if (js.includes('setInterval(updateTime, 1)') || js.includes('setInterval(updateTime,1)')) errors.push("JavaScript: Interval pada setInterval masih 1 ms. Ubah ke 1000 ms.");
      return errors;
    }
  },
  {
    id: 5,
    title: "Form Login Gagal Submit",
    description: "Form login ini tidak bisa di-submit sama sekali, dan pesan error-nya transparan (tidak kelihatan). Bisakah kamu menemukannya?",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Login</title>
</head>
<body>
  <div class="login-box">
    <h2>Login</h2>
    <!-- Harusnya pakai tag <form> supaya bisa submit & mencegah reload -->
    <div id="login-form">
      <input type="text" id="username" placeholder="Username">
      <input type="password" id="password" placeholder="Password">
      <p id="error-msg">Password harus lebih dari 6 karakter</p>
      <button type="submit" id="submit-btn">Login</button>
    </div>
  </div>
</body>
</html>`,
    initialCss: `body {
  font-family: Arial, sans-serif;
  background: #f0f2f5;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.login-box {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  width: 300px;
  display: flex;
  flex-direction: column;
}

input {
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 10px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

#error-msg {
  color: red;
  font-size: 0.85rem;
  margin-top: -5px;
  margin-bottom: 10px;
  /* Error ada, tapi transparan! */
  opacity: 0;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  // Kita coba submit di tag div, yang mana tidak punya event 'submit'
  const form = document.getElementById('login-form');
  const password = document.getElementById('password');
  const errorMsg = document.getElementById('error-msg');

  form.addEventListener('submit', (e) => {
    // method dipanggil tanpa kurung
    e.preventDefault;
    
    // Logika salah
    if (password.value.length < 0) {
      errorMsg.style.opacity = '1';
    } else {
      alert('Login Berhasil!');
      errorMsg.style.opacity = '0';
    }
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Login</title>
</head>
<body>
  <div class="login-box">
    <h2>Login</h2>
    <form id="login-form">
      <input type="text" id="username" placeholder="Username">
      <input type="password" id="password" placeholder="Password">
      <p id="error-msg">Password harus lebih dari 6 karakter</p>
      <button type="submit" id="submit-btn">Login</button>
    </form>
  </div>
</body>
</html>`,
    correctCss: `body {
  font-family: Arial, sans-serif;
  background: #f0f2f5;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.login-box {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  width: 300px;
  display: flex;
  flex-direction: column;
}

input {
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 10px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

#error-msg {
  color: red;
  font-size: 0.85rem;
  margin-top: -5px;
  margin-bottom: 10px;
  display: none; /* Lebih baik disembunyikan pakai display daripada opacity */
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const password = document.getElementById('password');
  const errorMsg = document.getElementById('error-msg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (password.value.length < 6) {
      errorMsg.style.display = 'block';
      errorMsg.style.opacity = '1';
    } else {
      alert('Login Berhasil!');
      errorMsg.style.display = 'none';
      errorMsg.style.opacity = '0';
    }
  });
});`,
    hints: [
      "HTML: Event 'submit' di JavaScript hanya merespons elemen <form>, bukan <div>. Coba ubah elemen pembungkus form menjadi tag <form>.",
      "CSS: Pesan error diatur opacity-nya menjadi 0. Akan lebih baik jika kamu mengubahnya menjadi `display: none` pada awalnya.",
      "JS: Sama seperti Date sebelumnya, `e.preventDefault` adalah method, panggil dengan kurung `()`.",
      "JS: Panjang string (.length) tidak mungkin minus (kurang dari 0). Sesuaikan syarat blok if dengan peringatannya (kurang dari 6 karakter)."
    ],
    solutionExplanation: {
      html: "Ubah `<div id=\"login-form\">` beserta penutupnya menjadi tag `<form id=\"login-form\">` agar event onsubmit berfungsi.",
      css: "Ubah properti `opacity: 0;` pada `#error-msg` menjadi `display: none;` untuk menyembunyikan div error sepenuhnya.",
      js: "1. Pemanggilan method `e.preventDefault` butuh tanda kurung: `e.preventDefault()`.\n2. Kondisi untuk memeriksa minimal panjang karakter haruslah `password.value.length < 6`, bukan `< 0`."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (html.includes('<div id="login-form">')) errors.push("HTML: Bungkus input login dengan tag <form>, bukan <div>.");
      if (js.includes('e.preventDefault;')) errors.push("JavaScript: e.preventDefault adalah method, jangan lupa tambahkan ().");
      if (js.includes('length < 0')) errors.push("JavaScript: Logika if salah. Panjang password tidak mungkin minus. Ubah menjadi < 6 sesuai pesannya.");
      return errors;
    }
  },
  {
    id: 6,
    title: "Kalkulator Aneh",
    description: "Kalkulator penjumlahan ini sangat aneh. Jika kita memasukkan angka 5 dan 5, hasilnya malah 55, bukan 10! Tampilannya juga sedikit berantakan.",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Kalkulator</title>
</head>
<body>
  <div class="calc-box">
    <h2>Penjumlahan</h2>
    <!-- Kenapa input-nya bisa dimasukkan huruf? -->
    <input type="text" id="num1" placeholder="Angka 1">
    <span>+</span>
    <input type="text" id="num2" placeholder="Angka 2">
    <button id="btn-calc">=</button>
    <h3 id="result">Hasil: 0</h3>
  </div>
</body>
</html>`,
    initialCss: `.calc-box {
  background: #f9f9f9;
  padding: 20px;
  width: 300px;
  margin: 50px auto;
  text-align: center;
  border: 1px solid #ccc;
  border-radius: 10px;
}

input {
  width: 80px;
  padding: 5px;
  /* Font size tidak berfungsi? */
  font-size: 16;
}

button {
  padding: 5px 15px;
  font-size: 16px;
  cursor: pointer;
}

#result {
  margin-top: 20px;
  /* Ingin teks tebal tapi salah properti */
  font: bold;
  color: #333;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  const num1 = document.getElementById('num1');
  const num2 = document.getElementById('num2');
  const btn = document.getElementById('btn-calc');
  const result = document.getElementById('result');

  btn.addEventListener('click', () => {
    // Kok hasilnya malah digabung (string concatenation)?
    const val1 = num1.value;
    const val2 = num2.value;
    
    const sum = val1 + val2;
    result.textContent = "Hasil: " + sum;
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Kalkulator</title>
</head>
<body>
  <div class="calc-box">
    <h2>Penjumlahan</h2>
    <input type="number" id="num1" placeholder="Angka 1">
    <span>+</span>
    <input type="number" id="num2" placeholder="Angka 2">
    <button id="btn-calc">=</button>
    <h3 id="result">Hasil: 0</h3>
  </div>
</body>
</html>`,
    correctCss: `.calc-box {
  background: #f9f9f9;
  padding: 20px;
  width: 300px;
  margin: 50px auto;
  text-align: center;
  border: 1px solid #ccc;
  border-radius: 10px;
}

input {
  width: 80px;
  padding: 5px;
  font-size: 16px;
}

button {
  padding: 5px 15px;
  font-size: 16px;
  cursor: pointer;
}

#result {
  margin-top: 20px;
  font-weight: bold;
  color: #333;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const num1 = document.getElementById('num1');
  const num2 = document.getElementById('num2');
  const btn = document.getElementById('btn-calc');
  const result = document.getElementById('result');

  btn.addEventListener('click', () => {
    // Menggunakan Number() atau parseInt() untuk mengubah teks menjadi angka
    const val1 = Number(num1.value);
    const val2 = Number(num2.value);
    
    const sum = val1 + val2;
    result.textContent = "Hasil: " + sum;
  });
});`,
    hints: [
      "HTML: Agar user hanya bisa memasukkan angka, ubah tipe <input> dari 'text' menjadi 'number'.",
      "CSS: Pada properti font-size milik input, angka 16 tidak memiliki satuan. Tambahkan 'px'.",
      "CSS: Untuk membuat teks menjadi tebal, gunakan 'font-weight: bold;', bukan 'font: bold;'.",
      "JS: Nilai (value) dari elemen input selalu berupa teks (string). Jika teks '5' ditambah teks '5', hasilnya '55'. Gunakan fungsi Number() atau parseInt() untuk mengubahnya menjadi angka matematik."
    ],
    solutionExplanation: {
      html: "Ubah atribut `type=\"text\"` menjadi `type=\"number\"` pada kedua elemen input agar browser memvalidasi input berupa angka.",
      css: "1. Tambahkan `px` pada `font-size: 16` menjadi `font-size: 16px;`.\n2. Ubah properti `font: bold;` menjadi `font-weight: bold;` pada `#result`.",
      js: "Gunakan `Number()` atau `parseInt()` saat mengambil `.value` dari input, agar nilainya bisa dijumlahkan secara matematika, bukan digabungkan (concatenation)."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (html.includes('type="text"')) errors.push("HTML: Ubah type='text' pada input menjadi type='number'.");
      if (css.includes('font-size: 16;') || css.includes('font-size:16;')) errors.push("CSS: Nilai font-size 16 tidak ada satuannya. Tambahkan px.");
      if (css.includes('font: bold')) errors.push("CSS: Properti untuk menebalkan huruf adalah font-weight, bukan font.");
      if (js.includes('const sum = val1 + val2;') && !js.includes('Number(') && !js.includes('parseInt(')) errors.push("JavaScript: Nilai dari input masih berupa string. Gunakan Number() atau parseInt() sebelum menjumlahkannya.");
      return errors;
    }
  },
  {
    id: 7,
    title: "Galeri Foto Error",
    description: "Saat kamu menekan salah satu dari tiga tombol gambar kecil, gambar besarnya seharusnya berubah mengikuti pilihanmu. Tapi JS-nya error dan layout-nya melebar keluar batas!",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Galeri</title>
</head>
<body>
  <div class="gallery">
    <!-- Gambar utama -->
    <img id="main-img" src="https://picsum.photos/id/10/400/300" alt="Main">
    
    <div class="thumbnails">
      <!-- Thumbnail -->
      <img class="thumb" src="https://picsum.photos/id/10/100/100" data-full="https://picsum.photos/id/10/400/300">
      <img class="thumb" src="https://picsum.photos/id/11/100/100" data-full="https://picsum.photos/id/11/400/300">
      <img class="thumb" src="https://picsum.photos/id/12/100/100" data-full="https://picsum.photos/id/12/400/300">
    </div>
  </div>
</body>
</html>`,
    initialCss: `.gallery {
  width: 400px;
  margin: 20px auto;
  border: 2px solid #ddd;
  padding: 10px;
}

#main-img {
  /* Lebar gambar melebihi wadahnya! Typo? */
  width: 100;
  height: auto;
  display: block;
}

.thumbnails {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}

.thumb {
  cursor: pointer;
  border: 2px solid transparent;
}

.thumb:hover {
  border-color: blue;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  const mainImg = document.getElementById('main-img');
  // querySelectorAll menghasilkan array/NodeList
  const thumbs = document.querySelectorAll('.thumb');

  // Error! Kita tidak bisa memasang event listener langsung ke array
  thumbs.addEventListener('click', function() {
    const fullSrc = this.getAttribute('data-full');
    mainImg.setAttribute('src', fullSrc);
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Galeri</title>
</head>
<body>
  <div class="gallery">
    <img id="main-img" src="https://picsum.photos/id/10/400/300" alt="Main">
    
    <div class="thumbnails">
      <img class="thumb" src="https://picsum.photos/id/10/100/100" data-full="https://picsum.photos/id/10/400/300">
      <img class="thumb" src="https://picsum.photos/id/11/100/100" data-full="https://picsum.photos/id/11/400/300">
      <img class="thumb" src="https://picsum.photos/id/12/100/100" data-full="https://picsum.photos/id/12/400/300">
    </div>
  </div>
</body>
</html>`,
    correctCss: `.gallery {
  width: 400px;
  margin: 20px auto;
  border: 2px solid #ddd;
  padding: 10px;
}

#main-img {
  width: 100%;
  height: auto;
  display: block;
}

.thumbnails {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}

.thumb {
  cursor: pointer;
  border: 2px solid transparent;
}

.thumb:hover {
  border-color: blue;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const mainImg = document.getElementById('main-img');
  const thumbs = document.querySelectorAll('.thumb');

  // Menggunakan forEach untuk meloop semua elemen dalam NodeList
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', function() {
      const fullSrc = this.getAttribute('data-full');
      mainImg.setAttribute('src', fullSrc);
    });
  });
});`,
    hints: [
      "HTML: Bagian HTML sebenarnya sudah benar. Fokus ke CSS dan JS.",
      "CSS: Pada elemen #main-img, properti width: 100; tidak bekerja karena kurang satuannya. Tambahkan '%'.",
      "JS: 'document.querySelectorAll' mengembalikan kumpulan elemen (NodeList). Kamu tidak bisa menggunakan '.addEventListener' langsung ke kumpulannya.",
      "JS: Gunakan '.forEach()' pada variabel thumbs untuk melakukan pengulangan (looping), dan pasang event listener pada masing-masing gambar kecil di dalamnya."
    ],
    solutionExplanation: {
      html: "Tidak ada masalah di HTML.",
      css: "Ubah `width: 100;` menjadi `width: 100%;` pada `#main-img` agar ukurannya menyesuaikan lebar kontainer secara responsif.",
      js: "Variabel `thumbs` adalah NodeList (kumpulan elemen). Kita harus menggunakan `thumbs.forEach(thumb => { thumb.addEventListener(...) })` untuk memasang event ke masing-masing elemen, bukan menempelkannya langsung ke kumpulan/array-nya."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (css.includes('width: 100;') || css.includes('width:100;')) errors.push("CSS: Tambahkan satuan persen (%) pada width milik #main-img.");
      if (js.includes('thumbs.addEventListener')) errors.push("JavaScript: Tidak bisa memanggil addEventListener langsung pada kumpulan elemen. Lakukan pengulangan dengan .forEach().");
      if (!js.includes('forEach')) errors.push("JavaScript: Kamu belum menggunakan forEach untuk melakukan perulangan pada elemen thumbs.");
      return errors;
    }
  },
  {
    id: 8,
    title: "Hitung Mundur Minus",
    description: "Aplikasi ini seharusnya menghitung mundur dari 5 ke 0 lalu menampilkan 'Waktu Habis!'. Tapi waktu malah bablas sampai minus dan detiknya lompat-lompat aneh karena setInterval yang tidak di-clear!",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Countdown</title>
</head>
<body>
  <div class="countdown-box">
    <!-- Warnanya kurang kontras dengan background hitam -->
    <h1 id="timer">5</h1>
    <button id="btn-start">Mulai</button>
  </div>
</body>
</html>`,
    initialCss: `body {
  background: black;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  font-family: Arial, sans-serif;
}

.countdown-box {
  text-align: center;
}

#timer {
  font-size: 5rem;
  /* Terlalu gelap di atas background hitam */
  color: #333;
}

button {
  padding: 10px 20px;
  font-size: 1.2rem;
  cursor: pointer;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  const timerDisplay = document.getElementById('timer');
  const btnStart = document.getElementById('btn-start');
  let count = 5;
  let intervalId;

  btnStart.addEventListener('click', () => {
    // Kalau ditekan berkali-kali, setInterval-nya akan tumpuk
    intervalId = setInterval(() => {
      count--;
      timerDisplay.textContent = count;
      
      if (count === 0) {
        timerDisplay.textContent = "Waktu Habis!";
        // clearInterval dipanggil pakai variabel yang mana?
        clearInterval();
      }
    }, 1000);
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Countdown</title>
</head>
<body>
  <div class="countdown-box">
    <h1 id="timer">5</h1>
    <button id="btn-start">Mulai</button>
  </div>
</body>
</html>`,
    correctCss: `body {
  background: black;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  font-family: Arial, sans-serif;
}

.countdown-box {
  text-align: center;
}

#timer {
  font-size: 5rem;
  color: white; /* atau kuning, hijau, dll asalkan terang */
}

button {
  padding: 10px 20px;
  font-size: 1.2rem;
  cursor: pointer;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const timerDisplay = document.getElementById('timer');
  const btnStart = document.getElementById('btn-start');
  let count = 5;
  let intervalId;

  btnStart.addEventListener('click', () => {
    // Mencegah penumpukan interval jika tombol ditekan banyak kali
    clearInterval(intervalId);
    
    intervalId = setInterval(() => {
      count--;
      
      if (count <= 0) {
        timerDisplay.textContent = "Waktu Habis!";
        clearInterval(intervalId);
      } else {
        timerDisplay.textContent = count;
      }
    }, 1000);
  });
});`,
    hints: [
      "CSS: Teks timer (#timer) menggunakan warna abu-abu gelap (#333) di atas background hitam. Ubah menjadi warna terang seperti putih (white).",
      "JS: Fungsi clearInterval() membutuhkan ID dari interval yang ingin dihentikan. Apa nama variabel penyimpan ID-nya?",
      "JS: Jika kamu menekan tombol 'Mulai' 3x berturut-turut, angkanya akan turun sangat cepat karena ada 3 interval berjalan bersamaan. Bersihkan interval sebelumnya menggunakan clearInterval setiap kali tombol ditekan, sebelum membuat interval baru.",
      "JS: Logika if (count === 0) masih membuat layar sempat menampilkan '0' sebelum diganti 'Waktu Habis' atau bablas. Ubah struktur percabangannya dengan hati-hati."
    ],
    solutionExplanation: {
      html: "HTML sudah benar.",
      css: "Ubah `color: #333;` pada `#timer` menjadi `color: white;` agar dapat dibaca.",
      js: "1. Pemanggilan `clearInterval()` harus menyertakan argumen: `clearInterval(intervalId)`.\n2. Sebelum `setInterval` dibuat, panggil `clearInterval(intervalId)` terlebih dahulu untuk mencegah *bug* interval ganda akibat menekan tombol berkali-kali.\n3. Perbaiki logika dengan mengecek `if (count <= 0)` untuk menugaskan tulisan 'Waktu Habis!', lalu `else` untuk menampilkan angka sisa waktu."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (css.includes('color: #333') || css.includes('color:#333')) errors.push("CSS: Warna teks timer masih #333. Ganti ke white atau warna terang lainnya.");
      if (js.includes('clearInterval()')) errors.push("JavaScript: clearInterval() membutuhkan argumen nama variabel penyimpan interval ID (yaitu intervalId).");
      if (js.indexOf('clearInterval') === js.lastIndexOf('clearInterval') && js.includes('intervalId = setInterval')) errors.push("JavaScript: Kamu harus memanggil clearInterval(intervalId) di LUAR setInterval (tepat saat tombol diklik) agar interval lama tidak menumpuk.");
      return errors;
    }
  },
  {
    id: 9,
    title: "Side Menu Terkunci",
    description: "Saat kamu klik 'Buka Menu', menu samping (sidebar) akan muncul ke layar. Tapi kamu tidak bisa menutupnya lagi karena tombol X (close) error!",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sidebar Menu</title>
</head>
<body>
  <button id="btn-open">Buka Menu</button>
  
  <div id="sidebar" class="sidebar">
    <button id="btn-close">X Tutup</button>
    <ul>
      <li>Home</li>
      <li>Profile</li>
      <li>Settings</li>
    </ul>
  </div>
</body>
</html>`,
    initialCss: `body {
  font-family: sans-serif;
  margin: 0;
  padding: 20px;
}

.sidebar {
  height: 100vh;
  width: 250px;
  background: #2c3e50;
  color: white;
  position: fixed;
  top: 0;
  /* Typo di posisi awal sidebar */
  rihgt: -250px;
  /* Transisi tidak berjalan mulus */
  transition: 0.3;
}

.sidebar.active {
  right: 0;
}

ul {
  list-style: none;
  padding: 20px;
}

li {
  padding: 15px 0;
  border-bottom: 1px solid #34495e;
}

button {
  padding: 10px;
  cursor: pointer;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const btnOpen = document.getElementById('btn-open');
  const btnClose = document.getElementById('btn-close');

  btnOpen.addEventListener('click', () => {
    sidebar.classList.add('active');
  });

  btnClose.addEventListener('click', () => {
    // Method untuk menghapus class itu bukan delete!
    sidebar.classList.delete('active');
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sidebar Menu</title>
</head>
<body>
  <button id="btn-open">Buka Menu</button>
  
  <div id="sidebar" class="sidebar">
    <button id="btn-close">X Tutup</button>
    <ul>
      <li>Home</li>
      <li>Profile</li>
      <li>Settings</li>
    </ul>
  </div>
</body>
</html>`,
    correctCss: `body {
  font-family: sans-serif;
  margin: 0;
  padding: 20px;
}

.sidebar {
  height: 100vh;
  width: 250px;
  background: #2c3e50;
  color: white;
  position: fixed;
  top: 0;
  right: -250px;
  transition: 0.3s;
}

.sidebar.active {
  right: 0;
}

ul {
  list-style: none;
  padding: 20px;
}

li {
  padding: 15px 0;
  border-bottom: 1px solid #34495e;
}

button {
  padding: 10px;
  cursor: pointer;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const btnOpen = document.getElementById('btn-open');
  const btnClose = document.getElementById('btn-close');

  btnOpen.addEventListener('click', () => {
    sidebar.classList.add('active');
  });

  btnClose.addEventListener('click', () => {
    sidebar.classList.remove('active');
  });
});`,
    hints: [
      "CSS: Sidebar awalnya ingin digeser ke kanan jauh (-250px), tapi ada salah ketik di properti 'right'.",
      "CSS: Properti transition nilainya 0.3, tapi tidak ada satuannya (seperti 's' untuk detik).",
      "JS: Untuk menghapus sebuah class melalui classList, gunakan method `.remove()`, bukan `.delete()`."
    ],
    solutionExplanation: {
      html: "HTML sudah benar.",
      css: "1. Ubah typo `rihgt: -250px;` menjadi `right: -250px;`.\n2. Tambahkan satuan s (second/detik) pada animasi transisi, dari `transition: 0.3;` menjadi `transition: 0.3s;`.",
      js: "JavaScript DOM API untuk menghapus class dari `classList` adalah `remove()`, bukan `delete()`. Maka ubah menjadi `sidebar.classList.remove('active');`."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (css.includes('rihgt:')) errors.push("CSS: Masih ada typo 'rihgt'. Ganti menjadi 'right'.");
      if (css.includes('transition: 0.3;') || css.includes('transition:0.3;')) errors.push("CSS: Tambahkan huruf 's' pada akhir nilai transition untuk menspesifikasikan detik.");
      if (js.includes('classList.delete')) errors.push("JavaScript: Gunakan method .remove() pada classList, jangan .delete().");
      return errors;
    }
  },
  {
    id: 10,
    title: "Tebak Angka Mustahil",
    description: "Aplikasi ini memintamu menebak angka 1 sampai 10. Jika tebakanmu benar, background akan berwarna hijau. Tapi sepertinya game ini mustahil dimenangkan karena logikanya keliru!",
    initialHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tebak Angka</title>
</head>
<body>
  <div class="game-box" id="game-box">
    <h2>Tebak Angka 1-10</h2>
    <input type="number" id="guess-input" placeholder="Tebakanmu">
    <button id="btn-guess">Tebak</button>
    <p id="message"></p>
  </div>
</body>
</html>`,
    initialCss: `body {
  font-family: Arial, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.game-box {
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  background-color: #eee;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  /* Tidak responsif pada transisi */
}

input {
  padding: 8px;
  font-size: 1rem;
}

button {
  padding: 8px 16px;
  font-size: 1rem;
  background-color: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
  /* Margin top hilang satuannya */
  margin-top: 10;
}`,
    initialJs: `document.addEventListener('DOMContentLoaded', () => {
  const guessInput = document.getElementById('guess-input');
  const btnGuess = document.getElementById('btn-guess');
  const message = document.getElementById('message');
  const gameBox = document.getElementById('game-box');

  // Angka random 0 sampai 9. Salah!
  const targetNumber = Math.floor(Math.random() * 10);

  btnGuess.addEventListener('click', () => {
    const guess = guessInput.value;
    
    // Perbandingan ketat (===) antara string dari input dan angka (number) selalu false!
    if (guess === targetNumber) {
      message.textContent = "Tepat Sekali!";
      gameBox.style.backgroundColor = '#4CAF50';
      gameBox.style.color = 'white';
    } else {
      message.textContent = "Salah! Coba lagi.";
      gameBox.style.backgroundColor = '#f44336';
      gameBox.style.color = 'white';
    }
  });
});`,
    correctHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tebak Angka</title>
</head>
<body>
  <div class="game-box" id="game-box">
    <h2>Tebak Angka 1-10</h2>
    <input type="number" id="guess-input" placeholder="Tebakanmu">
    <button id="btn-guess">Tebak</button>
    <p id="message"></p>
  </div>
</body>
</html>`,
    correctCss: `body {
  font-family: Arial, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.game-box {
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  background-color: #eee;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  transition: background-color 0.3s;
}

input {
  padding: 8px;
  font-size: 1rem;
}

button {
  padding: 8px 16px;
  font-size: 1rem;
  background-color: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
  margin-top: 10px;
}`,
    correctJs: `document.addEventListener('DOMContentLoaded', () => {
  const guessInput = document.getElementById('guess-input');
  const btnGuess = document.getElementById('btn-guess');
  const message = document.getElementById('message');
  const gameBox = document.getElementById('game-box');

  // Ditambah + 1 agar rentangnya 1 - 10
  const targetNumber = Math.floor(Math.random() * 10) + 1;

  btnGuess.addEventListener('click', () => {
    // Mengubah tipe string input menjadi number
    const guess = Number(guessInput.value);
    
    if (guess === targetNumber) {
      message.textContent = "Tepat Sekali!";
      gameBox.style.backgroundColor = '#4CAF50';
      gameBox.style.color = 'white';
    } else {
      message.textContent = "Salah! Coba lagi.";
      gameBox.style.backgroundColor = '#f44336';
      gameBox.style.color = 'white';
    }
  });
});`,
    hints: [
      "CSS: Cek properti margin-top pada tombol. Angka 10 tidak punya satuan px.",
      "JS: Rumus Math.floor(Math.random() * 10) menghasilkan angka 0 sampai 9. Supaya jadi 1 sampai 10, kamu harus menambahkannya dengan 1.",
      "JS: Data dari guessInput.value selalu bertipe string. Sedangkan targetNumber bertipe Number (angka). Karena kamu mengecek dengan '===', mereka tidak akan pernah dianggap sama. Gunakan parseInt() atau Number() pada input, ATAU gunakan '=='."
    ],
    solutionExplanation: {
      html: "HTML sudah benar.",
      css: "Tambahkan satuan px pada `margin-top: 10;` sehingga menjadi `margin-top: 10px;`.",
      js: "1. Tambahkan + 1 pada rumus random: `Math.floor(Math.random() * 10) + 1;`.\n2. Ubah tipe data tebakan menjadi integer dengan membungkusnya: `const guess = Number(guessInput.value);` sebelum melakukan if-condition."
    },
    checkAnswers: (html: string, css: string, js: string) => {
      const errors = [];
      if (css.includes('margin-top: 10;') || css.includes('margin-top:10;')) errors.push("CSS: Properti margin-top membutuhkan satuan px.");
      if (!js.includes('+ 1') && !js.includes('+1')) errors.push("JavaScript: Logika angka acak masih 0-9. Kamu harus menambahkan + 1 agar menjadi rentang 1-10.");
      
      const usesNumber = js.includes('Number(guessInput.value)') || js.includes('parseInt(guessInput.value)');
      const usesLooseEq = js.includes('guess == targetNumber') && !js.includes('guess === targetNumber');
      if (!usesNumber && !usesLooseEq) {
        errors.push("JavaScript: Perbandingan === akan selalu GAGAL karena tipe datanya berbeda (string vs number). Kamu bisa mengonversi input menjadi Number(), atau menggunakan '=='.");
      }
      return errors;
    }
  }
];
