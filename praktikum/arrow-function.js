// ============================================================
// PRAKTIKUM 4 - Perbandingan Function Biasa dan Arrow Function
// ============================================================

// Function biasa
function tambah(a, b) {
  //function biasa
  return a + b;
}

console.log(tambah(1, 2)); // Output: 3

// Arrow function
const tambahArrow = (a, b) => a + b; // arrow function
console.log(tambahArrow(2, 3)); // Output: 5

// Perbedaan yang diperhatikan:
// 1. Arrow function memiliki sintaks yang lebih ringkas
// 2. Arrow function tidak memiliki 'this' sendiri
// 3. Arrow function sangat cocok digunakan sebagai callback
