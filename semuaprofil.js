window.addEventListener("DOMContentLoaded", () => {
    const namaTersimpan = localStorage.getItem("namaProfil");
    const fotoTersimpan = localStorage.getItem("fotoProfil");
    const elNama = document.getElementById("header-nama");
    const elFoto = document.getElementById("header-foto");

    if (namaTersimpan && elNama) {
        elNama.textContent = namaTersimpan;
    }
    if (fotoTersimpan && elFoto) {
        elFoto.style.backgroundImage = `url('${fotoTersimpan}')`;
        elFoto.style.backgroundSize = "cover";
        elFoto.style.backgroundPosition = "center";
    }
});
document.getElementById("tombol-reset").addEventListener("click", () => {
    if (confirm("Kembalikan nama dan foto profil ke pengaturan awal?")) {
        localStorage.removeItem("namaProfil");
        localStorage.removeItem("fotoProfil");
        alert("Profil berhasil direset ke bawaan awal!");
        window.location.href = "../beranda/beranda.html";
    }
});
