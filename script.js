//Animasi AOS
AOS.init();

//Countdown menuju hari akad
const targetDate = new Date("2025-08-10T10:00:00").getTime();
const countdown = document.getElementById("countdown");
setInterval(() => {
  const now = new Date().getTime();
  const gap = targetDate - now;
  const d = Math.floor(gap / (1000 * 60 * 60 * 24));
  const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((gap % (1000 * 60)) / 1000);
  countdown.innerText = `${d}h ${h}j ${m}m ${s}d`;
}, 1000);

//Tombol Music
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

//Form Ucapan dan Tampilkan
const formUcapan = document.getElementById("formUcapan");
const daftarUcapan = document.getElementById("daftarUcapan");

formUcapan.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("namaUcapan").value.trim();
  const pesan = document.getElementById("isiUcapan").value.trim();

  if (!nama || !pesan) return;

  // Buat elemen baru
  const card = document.createElement("div");
  card.className = "bg-pink-100 dark:bg-gray-800 border border-pink-200 dark:border-gray-700 rounded-xl p-4 shadow-sm";

  card.innerHTML = `
      <p class="text-gray-800 dark:text-gray-200 italic">“${pesan}”</p>
      <p class="text-sm text-pink-600 mt-2 font-semibold text-right">— ${nama}</p>
    `;

  daftarUcapan.prepend(card); // Tampilkan di atas

  formUcapan.reset();
});

// Tombol Mode
function toggleDark() {
  document.documentElement.classList.toggle("dark");
  // Simpan preferensi ke localStorage
  const isDark = document.documentElement.classList.contains("dark");
  const tombol = document.querySelector("button[onclick='toggleDark()']");
  localStorage.setItem("tema", isDark ? "dark" : "light");
  tombol.innerHTML = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Saat halaman dimuat, cek preferensi
if (localStorage.getItem("tema") === "dark") {
  document.documentElement.classList.add("dark");
}

// Efek bunga jatuh sederhana
const jumlahBunga = 20;
for (let i = 0; i < jumlahBunga; i++) {
  const bunga = document.createElement("div");
  bunga.className = "bunga absolute w-4 h-4 bg-pink-300 rounded-full opacity-70 animate-fall";
  bunga.style.left = Math.random() * 100 + "vw";
  bunga.style.animationDelay = Math.random() * 5 + "s";
  document.body.appendChild(bunga);
}
