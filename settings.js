// =========================
// CHANGE PASSWORD
// =========================

function changePassword() {
  const oldPass = document.getElementById("oldPass").value;
  const newPass = document.getElementById("newPass").value;
  const confirmPass = document.getElementById("confirmPass").value;
  const msg = document.getElementById("msg");

  // 1. Tarik data 'user' yang tengah login dari localStorage
  let storedUser = JSON.parse(localStorage.getItem("user"));
  let isLoggedIn = localStorage.getItem("loggedIn");

  // Kalau takde user atau belum login
  if (!storedUser || isLoggedIn !== "true") {
    msg.style.color = "red";
    msg.innerText = "Ralat: Sila login terlebih dahulu!";
    return;
  }

  // 2. Check kalau password lama tak sama dengan password dalam sistem
  if (oldPass !== storedUser.password) {
    msg.style.color = "red";
    msg.innerText = "Old password is incorrect!";
    return;
  }

  // 3. Check kalau password baru dan confirm password tak match
  if (newPass !== confirmPass) {
    msg.style.color = "red";
    msg.innerText = "New password does not match!";
    return;
  }

  // (Optional) Check kalau password baru kosong
  if (!newPass) {
    msg.style.color = "red";
    msg.innerText = "New password cannot be empty!";
    return;
  }

  // 4. Update password baru ke dalam objek storedUser
  storedUser.password = newPass;

  // 5. Simpan balik objek user yang dah diupdate ke dalam localStorage
  localStorage.setItem("user", JSON.stringify(storedUser));

  // Kosongkan input box lepas berjaya tukar
  document.getElementById("oldPass").value = "";
  document.getElementById("newPass").value = "";
  document.getElementById("confirmPass").value = "";

  msg.style.color = "green";
  msg.innerText = "Password updated successfully!";
}