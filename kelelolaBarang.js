document.addEventListener('DOMContentLoaded', function () {
  const panelKanan = document.getElementById('panelKanan');
  const btnTambah = document.getElementById('btnTambah');
  const btnBatal = document.getElementById('btnBatal');
  const formBarang = document.getElementById('formBarang');
  const tbody = document.querySelector('#tabelBarang tbody');
  const inputCari = document.getElementById('inputCari');

  // Input Form
  const inputFile = document.getElementById('gambar-barang');
  const previewGambar = document.getElementById('preview-gambar');
  const inputNama = document.getElementById('nama-barang');
  const inputKategori = document.getElementById('kategori-barang');
  const inputHarga = document.getElementById('harga-barang');
  const inputSatuan = document.getElementById('satuan-barang');
  const inputStock = document.getElementById('stock-barang');

  let modeAksi = 'tambah'; 
  let currentRow = null;   

  // 1. Tombol Tambah (+) diklik -> Tombol menjadi hijau & panel terbuka
  btnTambah.addEventListener('click', function () {
    modeAksi = 'tambah';
    currentRow = null;
    formBarang.reset();
    previewGambar.src = '';
    previewGambar.style.display = 'none';
    
    panelKanan.classList.remove('hidden');
    btnTambah.classList.add('aktif');
  });

  // 2. Tombol Batal diklik -> Panel tertutup & tombol kembali putih
  btnBatal.addEventListener('click', function () {
    panelKanan.classList.add('hidden');
    btnTambah.classList.remove('aktif');
  });

  // 3. Preview Gambar
  inputFile.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
      previewGambar.src = URL.createObjectURL(file);
      previewGambar.style.display = 'block';
    }
  });

  // 4. Aksi Edit dan Hapus pada Tabel
  tbody.addEventListener('click', function (e) {
    const tr = e.target.closest('tr');
    if (!tr) return;

    // Tombol Hapus
    if (e.target.closest('.btn-hapus')) {
      if (confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
        tr.remove();
      }
      return;
    }

    // Tombol Edit
    if (e.target.closest('.btn-edit')) {
      modeAksi = 'edit';
      currentRow = tr;
      
      const imgEl = tr.querySelector('.foto-barang');
      const nama = tr.cells[1].textContent.trim();
      const unit = tr.cells[2].textContent.trim();
      const hargaRaw = tr.cells[3].textContent.replace(/[^0-9]/g, '');
      const sup = tr.cells[4].textContent.trim();

      if (imgEl && imgEl.src) {
        previewGambar.src = imgEl.src;
        previewGambar.style.display = 'block';
      }

      inputNama.value = nama;
      inputHarga.value = hargaRaw;
      inputSatuan.value = unit;
      inputStock.value = sup;

      panelKanan.classList.remove('hidden');
      btnTambah.classList.add('aktif');
    }
  });

  // 5. Submit Form (Simpan Data Baru atau Edit)
  formBarang.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama = inputNama.value.trim();
    const hargaNum = Number(inputHarga.value).toLocaleString('id-ID');
    const hargaFormatted = 'Rp ' + hargaNum;
    const satuan = inputSatuan.value.trim();
    const stock = inputStock.value.trim();
    const imgSrc = previewGambar.src || 'beras.webp';

    if (modeAksi === 'tambah') {
      const newTr = document.createElement('tr');
      newTr.innerHTML = `
        <td><img class="foto-barang" src="${imgSrc}" alt="${nama}"></td>
        <td>${nama}</td>
        <td>${satuan}</td>
        <td>${hargaFormatted}</td>
        <td>${stock}</td>
        <td>
          <div class="aksi">
            <button type="button" class="btn-aksi btn-edit" aria-label="Edit">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                <rect x="3" y="21" width="18" height="2"/>
              </svg>
            </button>
            <button type="button" class="btn-aksi btn-hapus" aria-label="Hapus">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M9 3h6l1 1h4v2H4V4h4l1-1zM5 8h14l-1 13H6L5 8zm4 2v9h2v-9H9zm4 0v9h2v-9h-2z"/>
              </svg>
            </button>
          </div>
        </td>
      `;
      tbody.appendChild(newTr);
    } else if (modeAksi === 'edit' && currentRow) {
      currentRow.cells[0].querySelector('.foto-barang').src = imgSrc;
      currentRow.cells[1].textContent = nama;
      currentRow.cells[2].textContent = satuan;
      currentRow.cells[3].textContent = hargaFormatted;
      currentRow.cells[4].textContent = stock;
    }

    // Tutup panel dan kembalikan tombol tambah ke warna putih
    panelKanan.classList.add('hidden');
    btnTambah.classList.remove('aktif');
  });

  // 6. Pencarian Barang
  inputCari.addEventListener('input', function () {
    const keyword = inputCari.value.toLowerCase();
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(row => {
      const namaBarang = row.cells[1].textContent.toLowerCase();
      if (namaBarang.includes(keyword)) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  });
});