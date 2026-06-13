// =========================
// REGISTER USER
// =========================

function register() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  const user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Registration successful!");
  window.location.href = "login.html";
}

// =========================
// LOGIN USER
// =========================

function login() {

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedUser = JSON.parse(localStorage.getItem("user"));

  // No registered user
  if (!storedUser) {
    alert("No account found. Please register first.");
    return;
  }

  // Wrong credentials
  if (email !== storedUser.email || password !== storedUser.password) {
    alert("Invalid email or password!");
    return;
  }

  // Successful login
  alert("Login successful!");

  localStorage.setItem("loggedIn", "true");

  window.location.href = "dashboard.html";
}

function logout() {
  const confirmLogout = confirm("Do you want to log out and return to the start page?");

  if (!confirmLogout) {
    return;
  }

  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}
