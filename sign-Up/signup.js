

const API_URL = `${API_BASE_URL}/api/auth/signup`;

const signupForm = document.getElementById("signupForm");
const pass = document.getElementById("password");
const confirmPass = document.getElementById("confirmPassword");

const showPass = document.getElementById("showPass");
const showConfirm = document.getElementById("showConfirm");


showPass.addEventListener("click", () => {
  if (pass.type === "password") {
    pass.type = "text";
    showPass.textContent = "🙈";
  } else {
    pass.type = "password";
    showPass.textContent = "👁";
  }
});



signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const password = document.getElementById("password").value;

  const confirmPassword = document.getElementById("confirmPassword").value;

  const agree = document.getElementById("agree");

  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill all fields");

    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");

    return;
  }

  if (!agree.checked) {
    alert("Please accept Terms & Conditions");

    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,

        email,

        password,
      }),
    });

    const data = await response.json();

    alert(data.message);

    if (response.ok) {
      signupForm.reset();

      window.location.href = "../login/login.html";
    }
  } catch (error) {
    console.log(error);

    alert("Server Error");
  }
});


showConfirm.addEventListener("click", () => {
  if (confirmPass.type === "password") {
    confirmPass.type = "text";
    showConfirm.textContent = "🙈";
  } else {
    confirmPass.type = "password";
    showConfirm.textContent = "👁";
  }
});
