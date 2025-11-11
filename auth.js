// Function to show messages
function showMessage(message, type = "success") {
  const messageDiv = document.getElementById("message");
  messageDiv.className = `mt-4 text-center p-3 rounded-md ${
    type === "success"
      ? "bg-green-100 text-green-800 border border-green-300"
      : "bg-red-100 text-red-800 border border-red-300"
  }`;
  messageDiv.textContent = message;
  messageDiv.classList.remove("hidden");
}

// Handle login form submission
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Basic validation
    if (!email || !password) {
      showMessage("Please fill in all fields", "error");
      return;
    }

    // Simulate login process
    showMessage("Login successful! Welcome back.", "success");
  });
}

// Handle register form submission
if (document.getElementById("registerForm")) {
  document
    .getElementById("registerForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      // Basic validation
      if (!fullName || !email || !password || !confirmPassword) {
        showMessage("Please fill in all fields", "error");
        return;
      }

      if (password !== confirmPassword) {
        showMessage("Passwords do not match", "error");
        return;
      }

      if (password.length < 6) {
        showMessage("Password must be at least 6 characters long", "error");
        return;
      }

      // Simulate registration process
      showMessage("Registration successful! You can now login.", "success");
    });
}
