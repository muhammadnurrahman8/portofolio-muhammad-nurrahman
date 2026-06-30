/* ====== THEME TOGGLE ====== */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function applyTheme(theme) {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️ Mode';
  } else {
    root.removeAttribute('data-theme');
    themeToggle.textContent = '🌙 Mode';
  }
  localStorage.setItem('nr_theme', theme);
}

applyTheme(localStorage.getItem('nr_theme') || 'light');

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ====== MOBILE NAV ====== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ====== TODO LIST ====== */
const todoInput = document.getElementById('todoInput');
const todoAddBtn = document.getElementById('todoAddBtn');
const todoListEl = document.getElementById('todoList');

function getTodos() {
  return JSON.parse(localStorage.getItem('nr_todos') || '[]');
}
function saveTodos(todos) {
  localStorage.setItem('nr_todos', JSON.stringify(todos));
}
function renderTodos() {
  const todos = getTodos();
  todoListEl.innerHTML = '';
  if (todos.length === 0) {
    todoListEl.innerHTML = '<p style="text-align:center;color:var(--text-soft);font-size:0.85rem;">Belum ada tugas. Tambahkan satu!</p>';
    return;
  }
  todos.forEach((todo, i) => {
    const item = document.createElement('div');
    item.className = 'todo-item' + (todo.done ? ' done' : '');
    item.innerHTML = `<span data-i="${i}">${todo.text}</span><button data-del="${i}">✕</button>`;
    todoListEl.appendChild(item);
  });
}
todoAddBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;
  const todos = getTodos();
  todos.push({ text, done: false });
  saveTodos(todos);
  todoInput.value = '';
  renderTodos();
}

todoListEl.addEventListener('click', e => {
  if (e.target.dataset.del !== undefined) {
    const todos = getTodos();
    todos.splice(Number(e.target.dataset.del), 1);
    saveTodos(todos);
    renderTodos();
  } else if (e.target.dataset.i !== undefined) {
    const todos = getTodos();
    const i = Number(e.target.dataset.i);
    todos[i].done = !todos[i].done;
    saveTodos(todos);
    renderTodos();
  }
});

renderTodos();

/* ====== PROYEK (shared dengan Admin Panel) ====== */
const defaultProyek = [
  {
    judul: 'Algoritma A* & 8-Puzzle',
    deskripsi: 'Implementasi algoritma A* untuk menyelesaikan 8-Puzzle menggunakan heuristik Manhattan Distance.',
    tags: ['Python', 'Algoritma'],
    linkDemo: '',
    linkGithub: '',
    tanggal: '31 Mar 2025'
  },
  {
    judul: 'Web Portfolio',
    deskripsi: 'Website portfolio pribadi dengan dashboard admin berbasis fitur CRUD.',
    tags: ['PHP', 'MySQL', 'CSS'],
    linkDemo: '',
    linkGithub: '',
    tanggal: '01 Mei 2025'
  },
  {
    judul: 'GearUp Marketplace',
    deskripsi: 'Platform jual beli gaming gear dengan multi-role: Admin, Seller, Buyer.',
    tags: ['PHP', 'MySQL', 'CSS'],
    linkDemo: '',
    linkGithub: '',
    tanggal: '20 Mei 2025'
  }
];

function getProyek() {
  const data = localStorage.getItem('nr_proyek');
  if (!data) {
    localStorage.setItem('nr_proyek', JSON.stringify(defaultProyek));
    return defaultProyek;
  }
  return JSON.parse(data);
}

function renderProyek() {
  const grid = document.getElementById('proyekGrid');
  const list = getProyek();
  if (list.length === 0) {
    grid.innerHTML = '<div class="empty-state">Belum ada proyek. Tambahkan lewat Admin Panel.</div>';
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="proyek-card">
      <div class="proyek-thumb">💻</div>
      <div class="proyek-body">
        <div class="proyek-date">${p.tanggal || ''}</div>
        <div class="proyek-title">${p.judul}</div>
        <div class="proyek-desc">${p.deskripsi}</div>
        <div class="tag-row">${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="proyek-links">
          ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank">Live Demo →</a>` : ''}
          ${p.linkGithub ? `<a href="${p.linkGithub}" target="_blank">GitHub →</a>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

renderProyek();

/* ====== CONTACT FORM (demo, tanpa backend) ====== */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  formStatus.style.display = 'block';
  contactForm.reset();
  setTimeout(() => { formStatus.style.display = 'none'; }, 4000);
});
