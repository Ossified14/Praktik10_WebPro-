// ============================================================
// PRAKTIKUM 10 - map()
// ============================================================
const numbers = [1, 2, 3, 4];

const hasilMap = numbers.map(function (n) {
  return n * 2;
});

console.log("Map:", hasilMap); // Output: Map: [2, 4, 6, 8]

// ============================================================
// PRAKTIKUM 11 - filter()
// ============================================================
const hasilFilter = numbers.filter(function (n) {
  return n % 2 === 0;
});

console.log("Filter:", hasilFilter); // Output: Filter: [2, 4]

// ============================================================
// PRAKTIKUM 12 - reduce()
// ============================================================
const hasilReduce = numbers.reduce(function (acc, n) {
  return acc + n;
}, 0);

// acc = accumulator (hasil sementara)
// n   = nilai array saat ini
// 0   = nilai awal accumulator

console.log("Reduce:", hasilReduce); // Output: Reduce: 10

// ============================================================
// PRAKTIKUM 13 - Pure vs Non-Pure Function
// ============================================================

// Pure function
const tambah = (a, b) => a + b;
console.log("Pure:", tambah(3, 5)); // Output: Pure: 8
// Selalu menghasilkan output yang sama untuk input yang sama

// Non-pure function
let nilai = 0;

function tambahGlobal(x) {
  nilai += x;
  return nilai;
}

console.log("Non-Pure:", tambahGlobal(5)); // Output: Non-Pure: 5
console.log("Non-Pure:", tambahGlobal(5)); // Output: Non-Pure: 10
// Output berbeda walaupun input sama — karena bergantung pada state luar
