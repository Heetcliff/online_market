// // Загружаем корзину
// let cart = JSON.parse(localStorage.getItem("cart")) || [];

// function renderCart() {
//   const container = document.getElementById("cart-items");
//   const totalSum = document.getElementById("total-sum");

//   container.innerHTML = "";

//   let sum = 0;

//   cart.forEach((item, index) => {
//     sum += item.price;

//     const div = document.createElement("div");
//     div.className = "item";

//     div.innerHTML = `
//       <img src="${item.img}">
//       <div class="info">
//         <p class="name">${item.name}</p>
//         <p class="price">${item.price} ₸</p>
//       </div>
//       <button class="remove" onclick="removeItem(${index})">×</button>
//     `;

//     container.appendChild(div);
//   });

//   totalSum.textContent = sum + " ₸";
// }

// function removeItem(i) {
//   cart.splice(i, 1);
//   localStorage.setItem("cart", JSON.stringify(cart));
//   renderCart();
// }


// // =====================
// //  СОЗДАНИЕ ЗАКАЗА
// // =====================
// document.getElementById("checkout").onclick = () => {
//   if (cart.length === 0) {
//     alert("Корзина пуста!");
//     return;
//   }

//   const sum = cart.reduce((s, p) => s + p.price, 0);

//   // --- СОЗДАЁМ ЗАКАЗ ---
//   const newOrder = {
//     date: new Date().toLocaleString(),
//     items: cart,
//     total: sum
//   };

//   let orders = JSON.parse(localStorage.getItem("orders")) || [];
//   orders.push(newOrder);

//   localStorage.setItem("orders", JSON.stringify(orders));

//   alert("Спасибо за заказ! Сумма: " + sum + " ₸");

//   // очищаем корзину
//   cart = [];
//   localStorage.setItem("cart", JSON.stringify(cart));
//   renderCart();

//   // переход на страницу заказов
//   window.location.href = "orders.html";
// };


// // Запуск
// renderCart();
