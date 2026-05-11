// ============================================================
// PRAKTIKUM 30 - Shallow Copy pada Object
// ============================================================

const user = {
  name: "Aubrey",
  address: {
    city: "Bandung",
  },
};

const userCopy = { ...user }; // Shallow copy menggunakan spread operator

userCopy.name = "Karin";                // Mengubah properti level 1 (aman)
userCopy.address.city = "Jakarta";       // Mengubah nested object (BERPENGARUH ke asli!)

console.log("User Asli:", user);         // address.city juga berubah jadi Jakarta
console.log("User Copy:", userCopy);

// Penjelasan:
// - Spread operator hanya menyalin lapisan LUAR
// - address masih menunjuk object yang sama (referensi sama)
// - Perubahan nested object mempengaruhi KEDUANYA

// ============================================================
// PRAKTIKUM 31 - Shallow Copy pada Array
// ============================================================

const numbers = [{ value: 1 }, { value: 2 }];
const numbersCopy = [...numbers]; // Shallow copy array

numbersCopy[0].value = 99; // Mengubah object di dalam array

console.log("Array Asli:", numbers);    // numbers[0].value juga jadi 99
console.log("Array Copy:", numbersCopy);

// Hasil: nilai di array asli IKUT berubah karena shallow copy

// ============================================================
// PRAKTIKUM 32 - Deep Copy dengan JSON
// ============================================================

const userDeep = JSON.parse(JSON.stringify(user)); // Deep copy

userDeep.address.city = "Surabaya"; // Mengubah nested object pada salinan

console.log("User Asli:", user);       // city tetap "Jakarta" (tidak berubah)
console.log("User Deep Copy:", userDeep); // city berubah menjadi "Surabaya"

// Penjelasan:
// - JSON.stringify  → mengubah object menjadi string JSON
// - JSON.parse      → mengubah kembali string menjadi object baru
// - Hasilnya adalah salinan yang BENAR-BENAR TERPISAH dari data asli
// Catatan: JSON.parse/stringify tidak bisa menyalin fungsi, Date, undefined, dll.
