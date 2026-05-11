// ============================================================
// PRAKTIKUM 18 - Fetch Data dari API (function biasa)
// ============================================================

// fetch("https://jsonplaceholder.typicode.com/posts/1")
//   .then(function (response) {
//     return response.json();
//   })
//   .then(function (data) {
//     console.log("Data dari API:", data);
//   });

// Penjelasan Alur Eksekusi:
// 1) fetch() mengirim request ke server
// 2) Server merespons data
// 3) .then() pertama mengubah response menjadi JSON
// 4) .then() kedua menerima data hasil parsing
// 5) Data ditampilkan ke console

// ============================================================
// PRAKTIKUM 19 - Fetch dengan Arrow Function
// ============================================================

// fetch("https://jsonplaceholder.typicode.com/posts/1")
//   .then((res) => res.json())
//   .then((data) => console.log("Arrow Fetch:", data));

// ============================================================
// PRAKTIKUM 20 - Menangani Error Fetch
// ============================================================

fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Request gagal");
    }
    return res.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error("Error:", error.message));

// Untuk melihat error, ganti URL dengan URL yang tidak valid:
// fetch("https://jsonplaceholder.typicode.com/invalid-url")
//   .then((res) => {
//     if (!res.ok) {
//       throw new Error("Request gagal");
//     }
//     return res.json();
//   })
//   .then((data) => console.log(data))
//   .catch((error) => console.error("Error:", error.message));

// Hubungan Fetch dengan React:
// - fetch() biasanya dipanggil di useEffect
// - Data hasil fetch disimpan ke dalam state
// - Perubahan state memicu render ulang UI
