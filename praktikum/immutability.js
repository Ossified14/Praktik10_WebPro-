// ============================================================
// PRAKTIKUM 8 - Immutability pada Array
// ============================================================

// Cara MUTABLE (tidak dianjurkan) - mengubah data asli langsung
let tasks = ["Belajar JavaScript", "Belajar ES6"];

// cara mutable
tasks.push("Belajar React");
console.log("Mutable:", tasks); // Output: ['Belajar JavaScript', 'Belajar ES6', 'Belajar React']

// Cara IMMUTABLE (dianjurkan) - membuat data baru
// let tasks = ["Belajar JavaScript", "Belajar ES6"];

// cara immutable
// let newTasks = [...tasks, "Belajar React"];

// console.log("Original:", tasks);    // Output: ['Belajar JavaScript', 'Belajar ES6']
// console.log("Immutable:", newTasks); // Output: ['Belajar JavaScript', 'Belajar ES6', 'Belajar React']

// ============================================================
// PRAKTIKUM 9 - Simulasi State-Oriented Programming (Vanilla JS)
// ============================================================

// let state = {
//   count: 0,
// };

// function increment() {
//   state = {
//     ...state,
//     count: state.count + 1,
//   };
//   console.log(state);
// }

// increment();
// increment();
// increment();
// Output: {count: 1}, {count: 2}, {count: 3}
