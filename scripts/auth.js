// ===== تب‌ها =====
const tabBtns = document.querySelectorAll(".tab-btn");
const authForms = document.querySelectorAll(".auth-form");
const togglePasswords = document.querySelectorAll(".toggle-password");
const formMessage = document.getElementById("form-message");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;

    tabBtns.forEach(b => b.classList.remove("active"));
    authForms.forEach(f => f.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(target).classList.add("active");

    clearErrors();
  });
});

const switchLinks = document.querySelectorAll(".switch-tab");
switchLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.dataset.target;

    tabBtns.forEach(b => b.classList.remove("active"));
    authForms.forEach(f => f.classList.remove("active"));

    document.getElementById(target).classList.add("active");
    document.querySelector(`.tab-btn[data-target="${target}"]`).classList.add("active");

    clearErrors();
  });
});

// ===== Toggle password visibility =====
togglePasswords.forEach(toggle => {
  toggle.addEventListener("click", () => {
    const input = toggle.previousElementSibling;
    input.type = input.type === "password" ? "text" : "password";
    toggle.textContent = input.type === "password" ? "👁️" : "🙈";
  });
});

// ===== Validation =====
const signinForm = document.getElementById("signin");
const signupForm = document.getElementById("signup");

signinForm.addEventListener("submit", e => {
  e.preventDefault();
  clearErrors();
  formMessage.textContent = "";

  const email = signinForm.email.value.trim();
  const password = signinForm.password.value.trim();
  let hasError = false;

  if (!validateEmail(email)) {
    showError(signinForm.email, "Invalid email");
    hasError = true;
  }
  if (password.length < 6) {
    showError(signinForm.password, "Password must be at least 6 characters");
    hasError = true;
  }
  if (hasError) return;

  // Simulate login
  if (email !== "admin@example.com" || password !== "123456") {
    formMessage.textContent = "Incorrect email or password";
    formMessage.style.color = "#ff4d4f";
    return;
  }

  formMessage.textContent = "Login successful! Redirecting...";
  formMessage.style.color = "green";
  signinForm.reset();
});

signupForm.addEventListener("submit", e => {
  e.preventDefault();
  clearErrors();
  formMessage.textContent = "";

  const fullname = signupForm.fullname.value.trim();
  const email = signupForm.email.value.trim();
  const password = signupForm.password.value.trim();
  const confirm = signupForm.confirm_password.value.trim();
  let hasError = false;

  if (!fullname) {
    showError(signupForm.fullname, "Full name required");
    hasError = true;
  }
  if (!validateEmail(email)) {
    showError(signupForm.email, "Invalid email");
    hasError = true;
  }
  if (password.length < 6) {
    showError(signupForm.password, "Password must be at least 6 characters");
    hasError = true;
  }
  if (password !== confirm) {
    showError(signupForm.confirm_password, "Passwords do not match");
    hasError = true;
  }
  if (hasError) return;

  formMessage.textContent = "Sign Up successful! You can now Sign In.";
  formMessage.style.color = "green";
  signupForm.reset();
});

// ===== Helper functions =====
function showError(input, message) {
  input.classList.add("input-error");
  const error = document.createElement("p");
  error.className = "form-error";
  error.textContent = message;
  input.parentNode.appendChild(error);
}

function clearErrors() {
  document.querySelectorAll(".form-error").forEach(e => e.remove());
  document.querySelectorAll(".input-error").forEach(i => i.classList.remove("input-error"));
}

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}


togglePasswords.forEach(toggle => {
  toggle.addEventListener("click", () => {
    
    const input = toggle.parentElement.querySelector("input");
    if (input.type === "password") {
      input.type = "text";
      toggle.textContent = "🙈";
    } else {
      input.type = "password";
      toggle.textContent = "👁️";
    }
  });
});