// const products = JSON.parse(localStorage.getItem("products")) || [];
// let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// function renderFavorites() {
//   const container = document.getElementById("favorite-list");
//   container.innerHTML = "";

//   const items = products.filter(p => favorites.includes(p.id));

//   if (items.length === 0) {
//     container.innerHTML = "<h2>Нет избранных товаров 💔</h2>";
//     return;
//   }

//   items.forEach(item => {
//     const card = document.createElement("div");
//     card.className = "card";

//     card.innerHTML = `
//       <div class="favorite" onclick="removeFav(${item.id})">❤️</div>
//       <div class="img"><img src="${item.img}" /></div>
//       <p class="name">${item.name}</p>
//       <p class="price"><b>${item.price} ₸</b></p>
//     `;

//     container.appendChild(card);
//   });
// }

// function removeFav(id) {
//   favorites = favorites.filter(f => f !== id);
//   localStorage.setItem("favorites", JSON.stringify(favorites));
//   renderFavorites();
// }

// renderFavorites();
