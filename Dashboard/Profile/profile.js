const API_URL = `${API_BASE_URL}/api/profile`;

const token = localStorage.getItem("token");

const profileForm = document.getElementById("profileForm");
const user = JSON.parse(localStorage.getItem("user"));


// ==========================
// Load Logged In User
// ==========================


if (!user) {
  window.location.href = "../../login/login.html";
}

// Welcome Data

document.getElementById("name").value = user.name || "";

document.getElementById("email").value = user.email || "";

// ==========================
// BMI Calculator
// ==========================

const heightInput = document.getElementById("height");

const weightInput = document.getElementById("weight");

const bmiInput = document.getElementById("bmi");

function calculateBMI() {
  const height = parseFloat(heightInput.value);

  const weight = parseFloat(weightInput.value);

  if (!height || !weight) {
    bmiInput.value = "";

    return;
  }

  const bmi = weight / ((height / 100) * (height / 100));

  bmiInput.value = bmi.toFixed(1);
}

heightInput.addEventListener("input", calculateBMI);

weightInput.addEventListener("input", calculateBMI);

// ==========================
// Load Profile From Database
// ==========================

async function loadProfile() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await response.json();

    document.getElementById("name").value = data.name || "";

    document.getElementById("email").value = data.email || "";

    document.getElementById("gender").value = data.gender || "";

    document.getElementById("height").value = data.height || "";

    document.getElementById("weight").value = data.weight || "";

    document.getElementById("bmi").value = data.bmi || "";

    document.getElementById("activity").value =
      data.activity_level || "Sedentary";

    document.getElementById("goal").value = data.goal || "Weight Loss";

    document.getElementById("disease").value = data.disease || "None";

    document.getElementById("foodPreference").value =
      data.food_preference || "Vegetarian";
  } catch (error) {
    console.log(error);
  }
}

loadProfile();

// ==========================
// Save Profile
// ==========================


profileForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  calculateBMI();

  const profileData = {
    age: 0,

    gender: document.getElementById("gender").value,

    height: document.getElementById("height").value,

    weight: document.getElementById("weight").value,

    bmi: document.getElementById("bmi").value,

    activity_level: document.getElementById("activity").value,

    goal: document.getElementById("goal").value,

    disease: document.getElementById("disease").value,

    food_preference: document.getElementById("foodPreference").value,
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization: "Bearer " + token,
      },

      body: JSON.stringify(profileData),
    });

    const data = await response.json();

    alert(data.message);
  } catch (error) {
    console.log(error);
  }
});

// ==========================
// Logout
// ==========================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  if (confirm("Do you want to Logout?")) {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "../../login/login.html";
  }
});
