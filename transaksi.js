let totalTagihanSaatIni = 0;

function formatRupiahGlobal(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(angka);
}

function pilihMetode(metode) {
    const tampilanQris = document.getElementById("tampilanQris");
    const tampilanCash = document.getElementById("tampilanCash");
    const qrisTotalTagihan = document.getElementById("qrisTotalTagihan");
    const popupTotalTagihan = document.getElementById("popupTotalTagihan");
    const inputUang = document.getElementById("inputUang");
    const popupKembalian = document.getElementById("popupKembalian");

    const tagihanFormatted = formatRupiahGlobal(totalTagihanSaatIni);

    if (tampilanQris) tampilanQris.style.display = "none";
    if (tampilanCash) tampilanCash.style.display = "none";

    if (metode === "qris") {
        if (qrisTotalTagihan) qrisTotalTagihan.textContent = tagihanFormatted;
        if (tampilanQris) tampilanQris.style.display = "block";
    } else if (metode === "cash") {
        if (popupTotalTagihan) popupTotalTagihan.textContent = tagihanFormatted;
        if (inputUang) inputUang.value = "";
        if (popupKembalian) {
            popupKembalian.textContent = formatRupiahGlobal(0);
            popupKembalian.style.color = "";
        }
        if (tampilanCash) tampilanCash.style.display = "block";
    }
}

function perbaruiTagihanMetode() {
    const tagihanFormatted = formatRupiahGlobal(totalTagihanSaatIni);
    const qrisTotalTagihan = document.getElementById("qrisTotalTagihan");
    const popupTotalTagihan = document.getElementById("popupTotalTagihan");

    if (qrisTotalTagihan) qrisTotalTagihan.textContent = tagihanFormatted;
    if (popupTotalTagihan) popupTotalTagihan.textContent = tagihanFormatted;

    hitungKembalian();
}

function hitungKembalian() {
    const inputUang = document.getElementById("inputUang");
    const popupKembalian = document.getElementById("popupKembalian");
    if (!inputUang || !popupKembalian) return;

    const uangDiterima = Number(inputUang.value) || 0;
    const selisih = uangDiterima - totalTagihanSaatIni;

    if (uangDiterima === 0 && inputUang.value === "") {
        popupKembalian.textContent = formatRupiahGlobal(0);
        popupKembalian.style.color = "";
        return;
    }

    if (selisih >= 0) {
        popupKembalian.textContent = formatRupiahGlobal(selisih);
        popupKembalian.style.color = "#115e3b";
    } else {
        popupKembalian.textContent = "Kurang " + formatRupiahGlobal(Math.abs(selisih));
        popupKembalian.style.color = "red";
    }
}

// === FUNGSI KONTROL POP-UP ===
function tampilkanPopup(judul, isiHtml, tipe = "sukses") {
    const modal = document.getElementById("modalPopup");
    const iconEl = document.getElementById("popupIcon");
    const judulEl = document.getElementById("popupJudul");
    const isiEl = document.getElementById("popupIsi");

    if (!modal) return;

    judulEl.textContent = judul;
    isiEl.innerHTML = isiHtml;

    iconEl.className = "popup-icon " + tipe;
    iconEl.textContent = tipe === "sukses" ? "✓" : "!";

    modal.classList.add("aktif");
}

function tutupPopup() {
    const modal = document.getElementById("modalPopup");
    if (modal) modal.classList.remove("aktif");
}

function tutupPopupLuar(event) {
    if (event.target.id === "modalPopup") {
        tutupPopup();
    }
}

// Tutup pop-up saat menekan tombol ESC
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") tutupPopup();
});

// === GANTI FUNGSI konfirmasiPembayaran LAMA DENGAN INI ===
function konfirmasiPembayaran() {
    const formSidebar = document.getElementById("formSidebar");
    const opsiTerpilih = document.querySelector('input[name="metode_pembayaran"]:checked');
    const inputUang = document.getElementById("inputUang");
    const tampilanQris = document.getElementById("tampilanQris");
    const tampilanCash = document.getElementById("tampilanCash");

    if (totalTagihanSaatIni <= 0) {
        tampilkanPopup("Keranjang Kosong", "Silakan pilih produk terlebih dahulu sebelum melakukan pembayaran.", "error");
        return;
    }

    if (!opsiTerpilih) {
        tampilkanPopup("Metode Belum Dipilih", "Silakan pilih metode pembayaran terlebih dahulu (QRIS atau Tunai).", "error");
        return;
    }

    const metode = opsiTerpilih.value;
    const uangDiterima = Number(inputUang?.value) || 0;

    if (metode === "cash" && uangDiterima < totalTagihanSaatIni) {
        tampilkanPopup("Uang Tunai Kurang", "Nominal uang yang diterima masih kurang dari total tagihan.", "error");
        return;
    }

    const totalAkhir = totalTagihanSaatIni;
    const kembalian = metode === "cash" ? uangDiterima - totalAkhir : 0;

    let detailStruk = `
        <p>Pembayaran berhasil diproses.</p>
        <div class="struk-ringkas">
            <div class="struk-baris">
                <span>Metode Bayar</span>
                <strong>${metode === "qris" ? "QRIS" : "Tunai"}</strong>
            </div>
            <div class="struk-baris">
                <span>Total Tagihan</span>
                <span>${formatRupiahGlobal(totalAkhir)}</span>
            </div>
    `;

    if (metode === "cash") {
        detailStruk += `
            <div class="struk-baris">
                <span>Uang Diterima</span>
                <span>${formatRupiahGlobal(uangDiterima)}</span>
            </div>
            <div class="struk-baris">
                <span>Kembalian</span>
                <span>${formatRupiahGlobal(kembalian)}</span>
            </div>
        `;
    }

    detailStruk += `</div>`;

    // Tampilkan pop-up struk sukses
    tampilkanPopup("Transaksi Berhasil", detailStruk, "sukses");

    // Reset keranjang dan form sidebar
    localStorage.removeItem("keranjang_kasir");
    totalTagihanSaatIni = 0;

    if (formSidebar) formSidebar.reset();
    if (inputUang) inputUang.value = "";
    if (tampilanQris) tampilanQris.style.display = "none";
    if (tampilanCash) tampilanCash.style.display = "none";

    perbaruiTagihanMetode();

    if (typeof window.updateTampilanKeranjang === "function") {
        window.updateTampilanKeranjang();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const sidebarKanan = document.querySelector(".sidebarkanan");
    const daftarBelanjaEl = document.getElementById("daftarbelanja");
    const pembayaranEl = document.getElementById("pembayaran");
    const totalBayarEl = document.getElementById("totalbayar");
    const kategoriLinks = document.querySelectorAll(".kategori");
    const radioMetode = document.querySelectorAll('input[name="metode_pembayaran"]');

    if (kategoriLinks.length > 0) {
        kategoriLinks[0].classList.add("active");
    }

    kategoriLinks.forEach((link) => {
        link.addEventListener("click", function () {
            kategoriLinks.forEach((item) => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    radioMetode.forEach((radio) => {
        radio.addEventListener("change", function () {
            pilihMetode(this.value);
        });
    });

    window.updateTampilanKeranjang = function () {
        const keranjang = JSON.parse(localStorage.getItem("keranjang_kasir")) || [];

        if (keranjang.length === 0) {
            totalTagihanSaatIni = 0;
            perbaruiTagihanMetode();
            if (sidebarKanan) sidebarKanan.style.display = "none";
            return;
        }

        if (sidebarKanan) sidebarKanan.style.display = "block";

        daftarBelanjaEl.innerHTML = "";
        pembayaranEl.innerHTML = "";
        totalBayarEl.innerHTML = "";

        let subtotal = 0;
        let totalItem = 0;

        keranjang.forEach((item, index) => {
            const totalPerItem = item.harga * item.qty;
            subtotal += totalPerItem;
            totalItem += item.qty;

            const li = document.createElement("li");
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.style.alignItems = "center";
            li.style.gap = "10px";
            li.style.marginBottom = "10px";
            li.style.marginTop = "10px";

            li.innerHTML = `
        <div style="flex: 1;">
            <strong>${item.nama}</strong><br>
            <small>${formatRupiahGlobal(item.harga)} x ${item.qty}</small>
        </div>
        <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            <button type="button" onclick="ubahQty(${index}, -1)" style="background-color: #115e3b; color: white; border: none; border-radius: 4px; width: 26px; height: 26px; font-weight: bold; cursor: pointer;">-</button>
            <input type="number" class="input-qty" value="${item.qty}" min="1" onfocus="this.select()" onchange="ubahQtyManual(${index}, this.value)" style="width: 38px; height: 26px; text-align: center; border: 1px solid #cbd5e1; border-radius: 4px; font-size: 14px; font-weight: 600;">            <button type="button" onclick="ubahQty(${index}, 1)" style="background-color: #115e3b; color: white; border: none; border-radius: 4px; width: 26px; height: 26px; font-weight: bold; cursor: pointer;">+</button>
        </div>
`;

            daftarBelanjaEl.appendChild(li);
        });

        totalTagihanSaatIni = subtotal;

        pembayaranEl.innerHTML = `
            <li style="display:flex; justify-content:space-between;">
                <span>Total Barang:</span>
                <span>${totalItem} item</span>
            </li>
            <li style="display:flex; justify-content:space-between;">
                <span>Subtotal:</span>
                <span>${formatRupiahGlobal(subtotal)}</span>
            </li>
        `;

        totalBayarEl.innerHTML = `
            <li style="display:flex; justify-content:space-between; font-weight:bold; font-size:1.1em;">
                <span>Total:</span>
                <span>${formatRupiahGlobal(subtotal)}</span>
            </li>
        `;

        perbaruiTagihanMetode();
    };

window.ubahQty = function (index, perubahan) {
        let keranjang = JSON.parse(localStorage.getItem("keranjang_kasir")) || [];
        if (!keranjang[index]) return;

        keranjang[index].qty += perubahan;

        if (keranjang[index].qty <= 0) {
            keranjang.splice(index, 1);
        }

        localStorage.setItem("keranjang_kasir", JSON.stringify(keranjang));
        window.updateTampilanKeranjang();
    };

    window.ubahQtyManual = function (index, nilaiBaru) {
        let keranjang = JSON.parse(localStorage.getItem("keranjang_kasir")) || [];
        if (!keranjang[index]) return;

        let jumlah = parseInt(nilaiBaru, 10);

        if (isNaN(jumlah)) {
            jumlah = 1;
        }

        if (jumlah <= 0) {
            keranjang.splice(index, 1);
        } else {
            keranjang[index].qty = jumlah;
        }

        localStorage.setItem("keranjang_kasir", JSON.stringify(keranjang));
        window.updateTampilanKeranjang();
    };

    window.ubahQtyManual = function (index, nilaiBaru) {
    let keranjang = JSON.parse(localStorage.getItem("keranjang_kasir")) || [];
    if (!keranjang[index]) return;

    let jumlah = parseInt(nilaiBaru, 10);

    // Jika kotak dikosongkan atau diisi bukan angka, kembalikan ke 1
    if (isNaN(jumlah)) {
        jumlah = 1;
    }

    if (jumlah <= 0) {
        // Hapus item jika diketik 0 (sama seperti perilaku tombol -)
        keranjang.splice(index, 1);
    } else {
        keranjang[index].qty = jumlah;
    }

    localStorage.setItem("keranjang_kasir", JSON.stringify(keranjang));
    window.updateTampilanKeranjang();
};

    function simpanProdukKeKeranjang(produkBaru) {
        let keranjang = JSON.parse(localStorage.getItem("keranjang_kasir")) || [];
        const indexAda = keranjang.findIndex((item) => item.nama === produkBaru.nama);

        if (indexAda !== -1) {
            keranjang[indexAda].qty += 1;
        } else {
            keranjang.push({
                nama: produkBaru.nama,
                harga: Number(produkBaru.harga),
                qty: 1,
            });
        }

        localStorage.setItem("keranjang_kasir", JSON.stringify(keranjang));
        window.updateTampilanKeranjang();
    }

    window.updateTampilanKeranjang();

    window.addEventListener("storage", (event) => {
        if (event.key === "keranjang_kasir") {
            window.updateTampilanKeranjang();
        }
    });

    window.addEventListener("message", (event) => {
        if (event.data && event.data.type === "TAMBAH_PRODUK") {
            simpanProdukKeKeranjang(event.data.produk);
        }
    });
});
