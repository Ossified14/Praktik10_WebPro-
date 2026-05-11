// ============================================================
// PRAKTIKUM 16 - Closure Dasar
// ============================================================

function buatCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter = buatCounter();
counter(); // Output: 1
counter(); // Output: 2
counter(); // Output: 3

// Penjelasan:
// Fungsi dalam (return function) masih bisa mengakses variabel 'count'
// meskipun buatCounter() sudah selesai dieksekusi.
// Inilah yang disebut CLOSURE.

// ============================================================
// PRAKTIKUM 17 - Closure sebagai State
// ============================================================

// function buatState(nilaiAwal) {
//   let state = nilaiAwal;
//
//   return function (nilaiBaru) {
//     if (nilaiBaru !== undefined) {
//       state = nilaiBaru;
//     }
//     return state;
//   };
// }
//
// const hitung = buatState(0);
//
// console.log(hitung());  // Output: 0
// console.log(hitung(5)); // Output: 5
// console.log(hitung());  // Output: 5
//
// Penjelasan:
// - Closure digunakan untuk menyimpan state secara privat
// - Konsep ini menyerupai cara React menyimpan state di hook
