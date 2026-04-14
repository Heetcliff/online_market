const products = [
  { id: 1, name: "Қаймақ", price: 3000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdpzXtNchGwAPAj_KYbdvS3KiftMUm3M32vQ&s" },
  { id: 2, name: "Сүзбе", price: 1600, img: "https://static.ernur.kz/article/5fdc6b3431afa.jpg" },
  { id: 3, name: "Қатық", price: 1500, img: "https://avatars.mds.yandex.net/i?id=293d646aec9c8a4d727884fe4aaa058908f66af2-12569860-images-thumbs&n=13" },
  { id: 4, name: "Ірімшік", price: 3300, img: "https://i.ytimg.com/vi/HGK8KCfRER8/hq720.jpg" },
  { id: 5, name: "Қымыз", price: 1500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFY4heR2rUQtp9lA5lhMzkk11FkXl77b2_6w&s" },
  { id: 6, name: "Шұбат", price: 1000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI7CjrUKLcXNbL2hKWwJQ9BUDipMX_iHa2Zw&s" },
  { id: 7, name: "Сүт", price: 500, img: "https://massaget.kz/userdata/news/news_21227/photo.jpg" },
  { id: 8, name: "Айран", price: 500, img: "https://s3.coolclever.tech/img/0000000090042324/1000/35959.webp" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

localStorage.setItem("products", JSON.stringify(products));

// ====== PRODUCTS ======
function renderProducts(list = products) {
  const container = document.getElementById("product-list");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(item => {
    const isFav = favorites.includes(item.id);
    const count = cart.filter(p => p.id === item.id).length;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="favorite" onclick="toggleFavorite(${item.id})">${isFav ? "❤️" : "♡"}</div>
      <div class="img"><img src="${item.img}" alt="${item.name}"></div>
      <p class="name">${item.name}</p>
      <p class="price"><b>${item.price} ₸</b></p>
      <div class="buttons">
        ${count > 0 ? `<button class="minus" onclick="removeFromCart(${item.id})">-</button>` : ""}
        <button class="add" onclick="addToCart(${item.id})">+</button>
      </div>
    `;

    container.appendChild(card);
  });
}

// ====== FAVORITES ======
function toggleFavorite(id) {
  if (favorites.includes(id)) favorites = favorites.filter(f => f !== id);
  else favorites.push(id);

  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderProducts(applySearch());
}

// ====== SEARCH ======
function applySearch() {
  const q = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const filtered = products.filter(p => p.name.toLowerCase().includes(q));
  renderProducts(filtered);
  return filtered;
}

// ====== CART ======
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
}

function removeFromCart(id) {
  const idx = cart.findIndex(p => p.id === id);
  if (idx !== -1) cart.splice(idx, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  const count = document.getElementById("cart-count");
  if (count) count.textContent = cart.length;
  applySearch();
}

// INITIALIZE
document.getElementById("searchInput")?.addEventListener("input", applySearch);
document.getElementById("cart-count").textContent = cart.length;
renderProducts(products);
