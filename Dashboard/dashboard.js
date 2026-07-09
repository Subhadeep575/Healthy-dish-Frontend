
// ==========================================
// LOGIN PROTECTION
// ==========================================

function checkLogin() {
  const token = localStorage.getItem("token");

  if (!token) {
    Swal.fire({
      icon: "warning",
      title: "Login Required",
      text: "Please login first to access this page.",
      confirmButtonText: "Go to Login",
      confirmButtonColor: "#16a34a",
      allowOutsideClick: false,
    }).then(() => {
      window.location.replace("../Login/login.html");
    });

    return false;
  }

  return true;
}

checkLogin();




const API_URL = `${API_BASE_URL}/api/profile`;

const token = localStorage.getItem("token");
const downloadBtn = document.getElementById("downloadReport");

if (!token) {
  window.location.href = "../login/login.html";
}
console.log("Dashboard Loaded");

async function loadDashboard() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const profile = await response.json();

    // Welcome Name
    document.getElementById("welcomeName").textContent =
      "Hello " + profile.name + " 👋 ";

    // BMI
    document.getElementById("bmiValue").textContent = profile.bmi || "--";

    // Goal
    document.getElementById("goalValue").textContent = profile.goal || "--";

    // Calories (Temporary Formula)

    let calories = 2000;

    if (profile.goal === "Weight Loss") {
      calories = 1800;
    }

    if (profile.goal === "Maintain Weight") {
      calories = 2200;
    }

    if (profile.goal === "Weight Gain") {
      calories = 2600;
    }

    document.getElementById("calorieValue").textContent = calories;

    // Protein (Temporary Formula)

    if (profile.weight) {
      const protein = (profile.weight * 1.2).toFixed(0);

      document.getElementById("proteinValue").textContent = protein + " g";
    }
  } catch (error) {
    console.log(error);
  }
}

loadDashboard();

async function loadActivities() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/activities`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const activities = await response.json();

    const activityList = document.getElementById("activityList");

    activityList.innerHTML = "";

    activities.forEach((item) => {
      activityList.innerHTML += `

      <div class="activity-item">

        <div class="activity-icon">
          <i class="fa-solid fa-clock-rotate-left"></i>
        </div>

        <div class="activity-content">
          <h4>${item.activity}</h4>
          <p>${item.details}</p>
        </div>

        <span>${new Date(item.created_at).toLocaleDateString()}</span>

      </div>

      `;
    });
  } catch (error) {
    console.log(error);
  }
}
loadActivities();

downloadBtn.addEventListener("click", async () => {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const profile = await response.json();

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    // Title

    doc.setFontSize(22);
    doc.text("VegSwap Health Report", 20, 20);

    doc.setFontSize(12);
    doc.text("Generated: " + new Date().toLocaleString(), 20, 30);

    doc.line(20, 35, 190, 35);

    doc.setFontSize(14);

    doc.text("Personal Information", 20, 50);

    doc.setFontSize(12);

    doc.text("Name : " + profile.name, 20, 60);
    doc.text("Email : " + profile.email, 20, 70);
    doc.text("Age : " + profile.age, 20, 80);
    doc.text("Gender : " + profile.gender, 20, 90);

    doc.setFontSize(14);

    doc.text("Health Information", 20, 110);

    doc.setFontSize(12);

    doc.text("Height : " + profile.height + " cm", 20, 120);
    doc.text("Weight : " + profile.weight + " kg", 20, 130);
    doc.text("BMI : " + profile.bmi, 20, 140);
    doc.text("Goal : " + profile.goal, 20, 150);
    doc.text("Disease : " + profile.disease, 20, 160);
    doc.text("Food Preference : " + profile.food_preference, 20, 170);

    doc.line(20, 180, 190, 180);

    doc.setFontSize(11);

    doc.text("Thank you for using VegSwap.", 20, 195);

    doc.save("VegSwap_Health_Report.pdf");
  } catch (error) {
    console.log(error);

    alert("Failed to generate report.");
  }
});

// =======================
// Logout
// =======================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  const confirmLogout = confirm("Do you want to Logout?");

  if (!confirmLogout) return;

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "../index.html";
});
