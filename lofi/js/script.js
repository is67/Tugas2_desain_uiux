// Notifikasi sederhana
function showAlert(message, type = "info") {
  const alertBox = document.createElement("div");
  alertBox.textContent = message;
  alertBox.style.position = "fixed";
  alertBox.style.top = "20px";
  alertBox.style.right = "20px";
  alertBox.style.padding = "10px 15px";
  alertBox.style.borderRadius = "5px";
  alertBox.style.color = "#fff";
  alertBox.style.zIndex = "1000";

  if (type === "success") {
    alertBox.style.background = "#27ae60";
  } else if (type === "error") {
    alertBox.style.background = "#c0392b";
  } else {
    alertBox.style.background = "#2980b9";
  }

  document.body.appendChild(alertBox);

  setTimeout(() => {
    alertBox.remove();
  }, 3000);
}

// Validasi form register & login
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.querySelector(".register-form form");
  const loginForm = document.querySelector(".login-form form");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("nama").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!nama || !email || !password) {
        showAlert("Semua field wajib diisi!", "error");
      } else {
        showAlert("Registrasi berhasil!", "success");
        registerForm.reset();
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        showAlert("Email & Password wajib diisi!", "error");
      } else {
        showAlert("Login berhasil!", "success");
        window.location.href = "dashboard.html"; // redirect ke dashboard
      }
    });
  }
});
