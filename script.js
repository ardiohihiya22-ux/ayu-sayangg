// Konfigurasi Game
const angkaBenar = Math.floor(Math.random() * 10) + 1;

// Fungsi untuk Popup Pesan Utama
function tampilkanPesan() {
    const teks = "Halo Ayu sayang maaf yah untuk samua hal , tetap sabar yah dapatnya cowo kere hhh kasiannn yah sayang nasibnya kurang bagus mau emot ketawa tapi ndak tau eh gimana caranya (emot nangis)tuh ketikannya bayangin saja yah emotnya hihihi. ardi sayang ayu! ❤️";
    document.getElementById("pesan-cinta").innerText = teks;
    document.getElementById("popup").style.display = "block";
}

function tutupPesan() {
    document.getElementById("popup").style.display = "none";
}

// Fungsi Logika Game
function mainGame() {
    const input = document.getElementById("tebakan").value;
    const feedback = document.getElementById("game-feedback");

    if (input == angkaBenar) {
        feedback.innerHTML = "🎉 <strong>anjay betul!</strong> <br> Pesan Rahasia: 'maaf yah sayang blum bisa kasih semua yang ayu mau,I LOVE YOU SAYYYYAAAANNGGGGG.'";
        feedback.style.color = "#28a745";
    } else if (input > angkaBenar) {
        feedback.innerText = "Hhhh terlalu tinggi! Coba angka yang lebih kecil nyong. 😊";
        feedback.style.color = "#e67e22";
    } else if (input < angkaBenar && input != "") {
        feedback.innerText = " Hhhh terlalu rendah! Coba angka yang lebih besar nyong. 😉";
        feedback.style.color = "#e67e22";
    } else {
        feedback.innerText = "Isi angkanya dulu ya!";
    }
}

// Menutup modal jika klik di luar kotak
window.onclick = function(event) {
    const modal = document.getElementById("popup");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}