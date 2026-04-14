// =======================
//   АВТО-ОЧИСТКА ВСЕХ ПОЛЬЗОВАТЕЛЕЙ
// =======================

// Удаляем всех зарегистрированных пользователей и статус входа
// localStorage.removeItem("users");
// localStorage.removeItem("loggedUser");


// =======================
//   РЕГИСТРАЦИЯ
// =======================
function registerUser() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!name || !email || !password) {
    alert("Заполните все поля!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const already = users.find(u => u.email === email);
  if (already) {
    alert("Такой email уже зарегистрирован!");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Регистрация успешна!");

  // авторизация после регистрации
  localStorage.setItem("loggedUser", JSON.stringify(newUser));

  window.location.href = "main.html";
}



// =======================
//   ВХОД
// =======================
function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Неверный email или пароль!");
    return;
  }

  // сохраняем, что пользователь вошёл
  localStorage.setItem("loggedUser", JSON.stringify(user));

  // редирект после успешного входа
  window.location.href = "main.html";
}



// =======================
//   ПРОВЕРКА АВТОРИЗАЦИИ
// =======================
function checkAuth() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) {
    window.location.href = "login.html";
  }
}



// =======================
//   ВЫХОД
// =======================
function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}



// =======================
//   ЗАЩИТА КНОПОК НА ГЛАВНОЙ
// =======================
function protectButtons() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  if (!user) {
    document.querySelectorAll(".protected").forEach(btn => {
      btn.onclick = () => {
        alert("Сначала войдите в аккаунт!");
      };
    });
  }
}
