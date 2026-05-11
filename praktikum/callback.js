// ============================================================
// PRAKTIKUM 14 - Callback Dasar
// ============================================================

function prosesData(data, callback) {
  console.log("Data diterima:", data);
  callback(data);
}

function tampilkanData(data) {
  console.log("Menampilkan data:", data);
}

prosesData("Belajar Callback", tampilkanData);
// Output:
// Data diterima: Belajar Callback
// Menampilkan data: Belajar Callback

// Penjelasan:
// - tampilkanData tidak dipanggil langsung
// - Fungsi dikirim sebagai parameter
// - Fungsi dipanggil di dalam fungsi lain

// ============================================================
// PRAKTIKUM 15 - Callback dengan Arrow Function
// ============================================================

prosesData("Callback Arrow", (data) => {
  console.log("Arrow callback:", data);
});

// Output:
// Data diterima: Callback Arrow
// Arrow callback: Callback Arrow
