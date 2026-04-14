// let orders = JSON.parse(localStorage.getItem("orders")) || [];

// function renderOrders() {
//   const container = document.getElementById("orders-list");
//   container.innerHTML = "";

//   if (orders.length === 0) {
//     container.innerHTML = "<h2>У вас пока нет заказов 📭</h2>";
//     return;
//   }

//   orders.forEach((order, index) => {
//     const card = document.createElement("div");
//     card.className = "card";
//     card.style.marginBottom = "25px";

//     let productListHTML = "";
//     order.items.forEach(item => {
//       productListHTML += `
//         <div style="display:flex; align-items:center; gap:10px; margin:10px 0;">
//           <img src="${item.img}" style="width:50px; height:50px; border-radius:10px;">
//           <p>${item.name} — <b>${item.price} ₸</b></p>
//         </div>
//       `;
//     });

//     card.innerHTML = `
//       <h3>Заказ №${index + 1}</h3>
//       <p><b>Дата:</b> ${order.date}</p>
//       <p><b>Сумма заказа:</b> ${order.total} ₸</p>
//       <h4 style="margin-top:10px;">Товары:</h4>
//       ${productListHTML}
//     `;

//     container.appendChild(card);
//   });
// }

// renderOrders();
