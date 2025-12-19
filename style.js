// --- NAVBAR INTERACTION (Mobile Menu) ---
const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}

// --- FUNGSI GLOBAL UPDATE KERANJANG ---
function updateCartCount() {
    // 1. Ambil data terbaru dari LocalStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 2. Hitung total jumlah barang (quantity)
    let totalQty = 0;
    cart.forEach(item => {
        totalQty += item.quantity;
    });

    // 3. Update Badge di Desktop
    const desktopBadge = document.getElementById('cart-count');
    if (desktopBadge) {
        desktopBadge.innerText = totalQty;
        // Jika 0 sembunyikan, jika ada isi tampilkan
        desktopBadge.style.display = totalQty > 0 ? 'inline-block' : 'none';
    }

    // 4. Update Badge di Mobile
    const mobileBadge = document.getElementById('mobile-cart-count');
    if (mobileBadge) {
        mobileBadge.innerText = totalQty;
        mobileBadge.style.display = totalQty > 0 ? 'inline-block' : 'none';
    }
}

// --- JALANKAN OTOMATIS SAAT HALAMAN DIMUAT ---
// Ini yang memperbaiki masalah angka 0 saat pindah halaman
window.addEventListener('load', updateCartCount);
document.addEventListener('DOMContentLoaded', updateCartCount);

// --- HERO CAROUSEL LOGIC ---
let slideIndex = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let slideInterval;

function showSlide(n) {
    // Reset index jika melebihi batas
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    // Sembunyikan semua slide & reset dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Tampilkan slide yang aktif
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

function moveSlide(n) {
    slideIndex += n;
    showSlide(slideIndex);
    resetTimer(); // Reset timer saat tombol diklik manual
}

function currentSlide(n) {
    slideIndex = n;
    showSlide(slideIndex);
    resetTimer();
}

function startTimer() {
    // Ganti slide otomatis setiap 5 detik
    slideInterval = setInterval(() => {
        slideIndex++;
        showSlide(slideIndex);
    }, 5000); 
}

function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
}

// Jalankan slider hanya jika elemennya ada (untuk menghindari error di halaman lain)
if (document.getElementById('hero-carousel')) {
    showSlide(slideIndex);
    startTimer();
}