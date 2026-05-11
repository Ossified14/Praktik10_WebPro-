// ============================================================
// PRAKTIKUM 24 - Menampilkan Data Array ke HTML
// ============================================================

// Langkah 2 - Data Array
// const products = ["Laptop", "Mouse", "Keyboard"];

// Langkah 3 - Ambil elemen HTML
// const app = document.getElementById("app");

// Langkah 4 - Rendering Manual
// app.innerHTML = `
//   <ul>
//     <li>${products[0]}</li>
//     <li>${products[1]}</li>
//     <li>${products[2]}</li>
//   </ul>
// `;

// Langkah 5 - Rendering Dinamis dengan map()
const products = ["Laptop", "Mouse", "Keyboard"];
const app = document.getElementById("app");

const listHTML = products
  .map((item) => `<li>${item}</li>`)
  .join("");

app.innerHTML = `<ul>${listHTML}</ul>`;

// ============================================================
// PRAKTIKUM 25 - Menampilkan Data Object ke HTML
// Uncomment blok di bawah dan comment blok Praktikum 24
// ============================================================

// const products = [
//   { name: "Laptop",   price: 10000000 },
//   { name: "Mouse",    price: 150000 },
//   { name: "Keyboard", price: 300000 },
// ];
//
// const app = document.getElementById("app");
//
// const listHTML = products
//   .map(
//     (item) => `
//       <div>
//         <h4>${item.name}</h4>
//         <p>Harga: ${item.price}</p>
//       </div>
//     `
//   )
//   .join("");
//
// app.innerHTML = listHTML;
