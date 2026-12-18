// NASI UDUK JATI - INTERAKSI WEBSITE

// Efek suara sederhana dibuat langsung dengan Web Audio API.
// Tidak membutuhkan file audio tambahan.
let audioContext;
function playClickSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext = audioContext || new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(620, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(360, audioContext.currentTime + 0.09);
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, audioContext.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.12);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.13);
  } catch (error) {
    // Website tetap berjalan jika browser tidak mendukung Web Audio API.
  }
}

// Loader menghilang setelah halaman selesai dimuat.
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("pageLoader").classList.add("hide"), 500);
});

// Tahun otomatis pada footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Navigasi mobile.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  playClickSound();
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    playClickSound();
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Animasi elemen ketika masuk ke area layar.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Filter menu berdasarkan kategori.
const tabButtons = document.querySelectorAll(".tab-button");
const menuCards = document.querySelectorAll(".menu-card");
tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    playClickSound();
    tabButtons.forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    menuCards.forEach(card => {
      const shouldShow = filter === "semua" || card.dataset.category === filter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// Pilih menu: beri tanda pada kartu dan tampilkan pesan.
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

document.querySelectorAll(".select-menu").forEach(button => {
  button.addEventListener("click", () => {
    playClickSound();
    document.querySelectorAll(".menu-card").forEach(card => card.classList.remove("selected"));
    button.closest(".menu-card").classList.add("selected");
    showToast("Kamu memilih: " + button.dataset.item + ". Silakan lanjutkan pemesanan melalui GoFood.");
  });
});

// Suara klik untuk tautan dan tombol lain.
document.querySelectorAll(".click-sound").forEach(element => {
  element.addEventListener("click", () => playClickSound());
});

// Efek ripple saat tombol ditekan.
document.querySelectorAll(".btn, .tab-button, .select-menu, .header-order").forEach(element => {
  element.addEventListener("click", event => {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
    ripple.style.top = (event.clientY - rect.top - size / 2) + "px";
    element.style.position = "relative";
    element.style.overflow = "hidden";
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Menandai navigasi sesuai bagian yang sedang dilihat.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Jika file video belum tersedia, sembunyikan kontrol video agar placeholder terlihat.
const video = document.querySelector(".video-frame video");
video.addEventListener("error", () => {
  video.style.display = "none";
});
