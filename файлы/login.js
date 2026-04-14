// // Переключение вкладок
// document.getElementById("loginTab").onclick = () => showForm("login");
// document.getElementById("registerTab").onclick = () => showForm("register");

// function showForm(type) {
//   const loginForm = document.getElementById("loginForm");
//   const registerForm = document.getElementById("registerForm");

//   const loginTab = document.getElementById("loginTab");
//   const registerTab = document.getElementById("registerTab");

//   if (type === "login") {
//     loginForm.classList.add("active");
//     registerForm.classList.remove("active");

//     loginTab.classList.add("active");
//     registerTab.classList.remove("active");
//   } else {
//     registerForm.classList.add("active");
//     loginForm.classList.remove("active");

//     registerTab.classList.add("active");
//     loginTab.classList.remove("active");
//   }
// }

// // РЕГИСТРАЦИЯ
// function registerUser() {
//   const name = document.getElementById("regName").value;
//   const email = document.getElementById("regEmail").value;
//   const password = document.getElementById("regPassword").value;

//   if (!name || !email || !password) {
//     alert("Заполните все поля!");
//     return;
//   }

//   const user = { name, email, password };
//   localStorage.setItem("user", JSON.stringify(user));

//   alert("Аккаунт создан!");
//   showForm("login");
// }

// // ВХОД
// function loginUser() {
//   const email = document.getElementById("loginEmail").value;
//   const password = document.getElementById("loginPassword").value;

//   const savedUser = JSON.parse(localStorage.getItem("user"));

//   if (!savedUser) {
//     alert("Пользователь не найден!");
//     return;
//   }

//   if (email === savedUser.email && password === savedUser.password) {
//     alert("Вход успешный!");
//     window.location.href = "main.html";
//   } else {
//     alert("Неверный email или пароль!");
//   }
// }
