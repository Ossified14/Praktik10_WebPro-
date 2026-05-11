// ============================================================
// PRAKTIKUM 26 - Event Handling Klik Dasar
// ============================================================

const app = document.getElementById("app");

app.innerHTML = `
  <button id="btnKlik">Klik Saya</button>
`;

// Langkah 3 - Tambahkan Event Listener
const button = document.getElementById("btnKlik");
button.addEventListener("click", function () {
  alert("Tombol berhasil diklik");
});

// ============================================================
// PRAKTIKUM 27 - Event Handler Menggunakan Function Terpisah
// Uncomment blok di bawah dan comment blok Praktikum 26
// ============================================================

// const app = document.getElementById("app");
// app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;
//
// const button = document.getElementById("btnKlik");
//
// function handleClick() {
//   alert("Function handleClick dipanggil");
// }
//
// button.addEventListener("click", handleClick);

// ============================================================
// PRAKTIKUM 28 - Mengenal this Context
// Uncomment blok di bawah dan comment blok sebelumnya
// ============================================================

// const app = document.getElementById("app");
// app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;
//
// const button = document.getElementById("btnKlik");
//
// button.addEventListener("click", function () {
//   console.log(this);               // Output: <button id="btnKlik">...</button>
//   this.innerText = "Sudah Diklik"; // Tombol berubah teksnya
// });
//
// Hasil: tulisan tombol berubah jadi "Sudah Diklik"
// this menunjuk ke elemen button yang dipicu

// ============================================================
// PRAKTIKUM 29 - this pada Arrow Function (PERHATIKAN)
// Uncomment blok di bawah dan comment blok Praktikum 28
// ============================================================

// const app = document.getElementById("app");
// app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;
//
// const button = document.getElementById("btnKlik");
//
// button.addEventListener("click", () => {
//   console.log(this); // Output: Window {...}  <- bukan button!
//   // this.innerText = "Sudah Diklik"; // tidak berfungsi
// });
//
// Penjelasan:
// - Function biasa  → this = element pemicu event
// - Arrow function  → tidak punya this sendiri
// - Arrow function mengambil this dari scope luar (Window)
