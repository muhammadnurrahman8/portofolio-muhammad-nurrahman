/* ====== PROTEKSI HALAMAN ====== */
if (sessionStorage.getItem('nr_admin_logged_in') !== 'true') {
  window.location.href = 'login.html';
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('nr_admin_logged_in');
  window.location.href = '../index.html';
});

/* ====== NAVIGASI SIDEBAR ====== */
const views = ['dashboard', 'form', 'ubah'];
function showView(name) {
  views.forEach(v => {
    document.getElementById('view-' + v).style.display = v === name ? 'block' : 'none';
  });
  document.querySelectorAll('.side-link[data-view]').forEach(el => {
    el.classList.toggle('active', el.dataset.view === name);
  });
}

document.querySelectorAll('.side-link[data-view]').forEach(el => {
  el.addEventListener('click', () => {
    if (el.dataset.view === 'form') resetForm();
    showView(el.dataset.view);
  });
});

document.getElementById('tambahProyekBtn').addEventListener('click', () => {
  resetForm();
  showView('form');
  document.querySelector('.side-link[data-view="form"]').classList.add('active');
  document.querySelector('.side-link[data-view="dashboard"]').classList.remove('active');
});

/* ====== DATA PROYEK (localStorage, key sama dengan index.html) ====== */
function getProyek() {
  return JSON.parse(localStorage.getItem('nr_proyek') || '[]');
}
function saveProyek(list) {
  localStorage.setItem('nr_proyek', JSON.stringify(list));
}

function renderTable() {
  const list = getProyek();
  const body = document.getElementById('proyekTableBody');
  document.getElementById('statCount').textContent = list.length;

  if (list.length === 0) {
    body.innerHTML = '<tr class="empty-row"><td colspan="4">Belum ada proyek. Klik "Tambah Proyek" untuk memulai.</td></tr>';
    return;
  }

  body.innerHTML = list.map((p, i) => `
    <tr>
      <td>${p.judul}</td>
      <td class="row-tags">${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}</td>
      <td>${p.tanggal || '-'}</td>
      <td>
        <span class="action-link edit" data-edit="${i}">✏️ Edit</span>
        <span class="action-link hapus" data-del="${i}">🗑️ Hapus</span>
      </td>
    </tr>
  `).join('');
}

document.getElementById('proyekTableBody').addEventListener('click', e => {
  if (e.target.dataset.edit !== undefined) {
    openEdit(Number(e.target.dataset.edit));
  } else if (e.target.dataset.del !== undefined) {
    if (confirm('Yakin ingin menghapus proyek ini?')) {
      const list = getProyek();
      list.splice(Number(e.target.dataset.del), 1);
      saveProyek(list);
      renderTable();
    }
  }
});

function openEdit(index) {
  const list = getProyek();
  const p = list[index];
  document.getElementById('editIndex').value = index;
  document.getElementById('judul').value = p.judul;
  document.getElementById('deskripsi').value = p.deskripsi;
  document.getElementById('tags').value = (p.tags || []).join(', ');
  document.getElementById('linkDemo').value = p.linkDemo || '';
  document.getElementById('linkGithub').value = p.linkGithub || '';
  document.getElementById('tanggal').value = p.tanggal || '';
  document.getElementById('formTitle').textContent = '✏️ Edit Proyek';
  document.getElementById('submitProyekBtn').textContent = '💾 Simpan Perubahan';
  showView('form');
  document.querySelectorAll('.side-link[data-view]').forEach(el => el.classList.remove('active'));
  document.querySelector('.side-link[data-view="form"]').classList.add('active');
}

function resetForm() {
  document.getElementById('proyekForm').reset();
  document.getElementById('editIndex').value = -1;
  document.getElementById('formTitle').textContent = '+ Tambah Proyek';
  document.getElementById('submitProyekBtn').textContent = '💾 Simpan Proyek';
}

document.getElementById('resetFormBtn').addEventListener('click', resetForm);

document.getElementById('proyekForm').addEventListener('submit', e => {
  e.preventDefault();
  const list = getProyek();
  const index = Number(document.getElementById('editIndex').value);

  const data = {
    judul: document.getElementById('judul').value.trim(),
    deskripsi: document.getElementById('deskripsi').value.trim(),
    tags: document.getElementById('tags').value.split(',').map(t => t.trim()).filter(Boolean),
    linkDemo: document.getElementById('linkDemo').value.trim(),
    linkGithub: document.getElementById('linkGithub').value.trim(),
    tanggal: document.getElementById('tanggal').value.trim()
  };

  if (index >= 0) {
    list[index] = data;
  } else {
    list.push(data);
  }

  saveProyek(list);
  resetForm();
  renderTable();
  showView('dashboard');
  document.querySelectorAll('.side-link[data-view]').forEach(el => el.classList.remove('active'));
  document.querySelector('.side-link[data-view="dashboard"]').classList.add('active');
});

/* ====== UBAH PASSWORD ====== */
function getCredentials() {
  const saved = localStorage.getItem('nr_admin_cred');
  if (saved) return JSON.parse(saved);
  return { username: 'admin', password: 'admin123' };
}

const cred = getCredentials();
document.getElementById('newUser').value = cred.username;

document.getElementById('passForm').addEventListener('submit', e => {
  e.preventDefault();
  const newCred = {
    username: document.getElementById('newUser').value.trim(),
    password: document.getElementById('newPass').value
  };
  localStorage.setItem('nr_admin_cred', JSON.stringify(newCred));
  alert('Username & password berhasil diperbarui.');
  document.getElementById('newPass').value = '';
});

renderTable();
