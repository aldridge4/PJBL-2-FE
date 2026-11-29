const inputNama = document.getElementById("input-nama");
const inputFoto = document.getElementById("input-foto");
const previewFoto = document.getElementById("preview-foto");
const tombolReset = document.getElementById("tombol-reset");
let fotoBase64 = localStorage.getItem("fotoProfil") || "";

window.addEventListener("DOMContentLoaded", () => {
    const namaLama = localStorage.getItem("namaProfil");
    if (namaLama) {
        inputNama.value = namaLama;
    }
    if (fotoBase64) {
        previewFoto.style.backgroundImage = `url('${fotoBase64}')`;
    }
});

inputFoto.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = () => {
            fotoBase64 = reader.result;
            previewFoto.style.backgroundImage = `url('${fotoBase64}')`;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById("form-profil").addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("namaProfil", inputNama.value);
    if (fotoBase64) {
        localStorage.setItem("fotoProfil", fotoBase64);
    }
    alert("Profil berhasil diperbarui!");
    window.location.href = "../beranda/beranda.html";
});

if (tombolReset) {
    tombolReset.addEventListener("click", () => {
        localStorage.removeItem("namaProfil");
        localStorage.removeItem("fotoProfil");
        
        inputNama.value = "";
        inputFoto.value = "";
        fotoBase64 = "";
        previewFoto.style.backgroundImage = "none";

        alert("Profil berhasil direset ke bawaan awal!");
        window.location.href = "../beranda/beranda.html";
    });
}
