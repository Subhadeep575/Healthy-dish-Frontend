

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






// =====================================
// VegSwap AI Diet Recommendation
// Part 1
// =====================================

let currentDietPlan = "";

const generateBtn = document.getElementById("generateDietBtn");

const userData = JSON.parse(localStorage.getItem("userHealthData"));

if (userData) {
  document.getElementById("fullName").value = userData.name;
  document.getElementById("age").value = userData.age;
  document.getElementById("gender").value = userData.gender;
  document.getElementById("height").value = userData.height;
  document.getElementById("weight").value = userData.weight;
  document.getElementById("goal").value = userData.goal;
  document.getElementById("activity").value = userData.activity;
  document.getElementById("dietPreference").value = userData.dietPreference;
}

generateBtn.addEventListener("click", generateDiet);

// ==========================
// Download PDF Report
// ==========================

// ==========================
// Print Report
// ==========================
const printReportBtn = document.getElementById("printReportBtn");

printReportBtn.addEventListener("click", printReport);

function printReport() {
  window.print();
}

async function generateDiet() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first.");
    window.location.href = "../Login/login.html";
    return;
  }

  const loading = document.getElementById("loadingBox");
  const resultSection = document.getElementById("resultSection");

  loading.style.display = "block";
  resultSection.style.display = "none";
  resultSection.classList.remove("show");

  try {
    const response = await fetch(`${API_BASE_URL}/api/diet/generate`, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await response.json();

    loading.style.display = "none";

    if (!data.success) {
      alert(data.message);
      return;
    }

    resultSection.style.display = "block";
    resultSection.classList.add("show");

    currentDietPlan = data.dietPlan;
    displayDietPlan(data.dietPlan);
    loadDietHistory();
    document.querySelector(".report-actions").style.display = "flex";
  } catch (err) {
    loading.style.display = "none";

    console.log(err);

    alert("Failed to generate diet plan.");
  }
}

function getSection(text, start, end) {
  const startIndex = text.indexOf(start);

  if (startIndex === -1) return "";

  const contentStart = startIndex + start.length;

  let endIndex;

  if (end === "$") {
    endIndex = text.length;
  } else {
    endIndex = text.indexOf(end, contentStart);

    if (endIndex === -1) {
      endIndex = text.length;
    }
  }

  return text.substring(contentStart, endIndex).trim();
}

function formatMeal(text) {
  if (!text) return "";

  return (
    text

      // Foods
      .replace(/^[•*]\s*(.+?)$/gm, '<div class="food-item">🥗 $1</div>')

      // Calories
      .replace(
        /Meal Calories\s*:\s*(.+)/gi,
        '<div class="nutrition-badge calories">🔥 $1</div>',
      )

      // Protein
      .replace(
        /Meal Protein\s*:\s*(.+)/gi,
        '<div class="nutrition-badge protein">💪 $1</div>',
      )

      // Line breaks
      .replace(/\n/g, "<br>")
  );
}

function formatTips(text) {
  return text

    .replace(/^[-•]\s*/gm, "✔ ")

    .replace(/\n/g, "<br>");
}

function formatNote(text) {
  return `<p>${text}</p>`;
}

function extractNutritionSummary(summary) {
  return {
    totalCalories: summary.match(/Total Calories\s*:?\s*(\d+)/i)?.[1] || "N/A",

    totalProtein:
      summary.match(/Total Protein\s*:?\s*(\d+\.?\d*)/i)?.[1] || "N/A",

    carbs: summary.match(/Carbohydrates\s*:?\s*(\d+\.?\d*)/i)?.[1] || "N/A",

    fat: summary.match(/Fat\s*:?\s*(\d+\.?\d*)/i)?.[1] || "N/A",

    fiber: summary.match(/Fiber\s*:?\s*(\d+\.?\d*)/i)?.[1] || "N/A",

    water: summary.match(/Water Intake.*?:?\s*(\d+\.?\d*)/i)?.[1] || "N/A",
  };
}

function displayDietPlan(plan) {
  document.getElementById("resultSection").style.display = "block";
  const breakfast = getSection(plan, "## Breakfast", "## Mid Morning Snack");
  const morningSnack = getSection(plan, "## Mid Morning Snack", "## Lunch");

  const lunch = getSection(plan, "## Lunch", "## Evening Snack");

  const eveningSnack = getSection(plan, "## Evening Snack", "## Dinner");

  const dinner = getSection(plan, "## Dinner", "## Daily Nutrition Summary");

  const summary = getSection(
    plan,
    "## Daily Nutrition Summary",
    "## Personalized Health Tips",
  );
  const tips = getSection(
    plan,
    "## Personalized Health Tips",
    "## Important Note",
  );

  const note = getSection(plan, "## Important Note", "$");
  const summaryData = extractNutritionSummary(summary);

  const result = document.getElementById("resultSection");

  result.innerHTML = `

<div class="diet-result-container" id="dietReport">

    <div class="diet-title">
        🤖 AI Personalized Diet Plan
    </div>

    <div class="meal-card breakfast-card">

    <div class="meal-header">

        <div class="meal-icon">🍳</div>

        <div>

            <h2>Breakfast</h2>

            <span>Start your day healthy</span>

        </div>

    </div>

    <div class="meal-body">

        ${formatMeal(breakfast)}

    </div>

</div>

    <div class="meal-card snack-card">

    <div class="meal-header">

        <div class="meal-icon">🍎</div>

        <div>

            <h2>Mid Morning Snack</h2>

            <span>Healthy Energy Boost</span>

        </div>

    </div>

    <div class="meal-body">

        ${formatMeal(morningSnack)}

    </div>

</div>

    <div class="meal-card lunch-card">

<div class="meal-header">

<div class="meal-icon">🍛</div>

<div>

<h2>Lunch</h2>

<span>Main Meal</span>

</div>

</div>

<div class="meal-body">

${formatMeal(lunch)}

</div>

</div>

    <div class="meal-card evening-card">

    <div class="meal-header">

        <div class="meal-icon">🥜</div>

        <div>

            <h2>Evening Snack</h2>

            <span>Light & Nutritious</span>

        </div>

    </div>

    <div class="meal-body">

        ${formatMeal(eveningSnack)}

    </div>

</div>

    <div class="meal-card dinner-card">

<div class="meal-header">

<div class="meal-icon">🌙</div>

<div>

<h2>Dinner</h2>

<span>Light & Healthy</span>

</div>

</div>

<div class="meal-body">

${formatMeal(dinner)}

</div>

</div>

   <div class="summary-section">

    <h2 class="section-title">
        📊 Daily Nutrition Summary
    </h2>

    <div class="nutrition-grid">

        <div class="nutrition-card calories">

            <div class="nutrition-icon">🔥</div>

            <h3>Calories</h3>

            <p>${summaryData.totalCalories} kcal</p>

        </div>

        <div class="nutrition-card protein">

            <div class="nutrition-icon">💪</div>

            <h3>Protein</h3>

            <p>${summaryData.totalProtein} g</p>

        </div>

        <div class="nutrition-card carbs">

            <div class="nutrition-icon">🍚</div>

            <h3>Carbs</h3>

            <p>${summaryData.carbs} g</p>

        </div>

        <div class="nutrition-card fat">

            <div class="nutrition-icon">🥑</div>

            <h3>Fat</h3>

            <p>${summaryData.fat} g</p>

        </div>

        <div class="nutrition-card fiber">

            <div class="nutrition-icon">🥬</div>

            <h3>Fiber</h3>

            <p>${summaryData.fiber} g</p>

        </div>

        <div class="nutrition-card water">

            <div class="nutrition-icon">💧</div>

            <h3>Water</h3>

            <p>${summaryData.water} L</p>

        </div>

    </div>

</div>

<div class="tips-section">

<h2 class="section-title">

💡 Personalized Health Tips

</h2>

<div class="tips-box">

${formatTips(tips)}

</div>

</div>

<div class="note-section">

<h2 class="section-title">

⚠ Important Note

</h2>

<div class="warning-box">

${formatNote(note)}

</div>

</div>

</div>

`;

  document.querySelector(".report-actions").style.display = "flex";
}

function downloadDietPDF() {
  if (!currentDietPlan) {
    alert("Generate a diet plan first.");

    return;
  }

  const { jsPDF } = window.jspdf;

  const doc = new jsPDF();

  let y = 20;

  // =======================
  // Header
  // =======================

  doc.setFontSize(22);
  doc.setFont(undefined, "bold");
  doc.text("VegSwap AI Diet Report", 20, y);

  y += 10;

  doc.setDrawColor(0, 150, 0);
  doc.line(20, y, 190, y);

  y += 12;

  doc.setFontSize(11);
  doc.setFont(undefined, "normal");

  doc.text("Generated : " + new Date().toLocaleString(), 20, y);

  y += 15;

  // =======================
  // AI Report
  // =======================

  const lines = doc.splitTextToSize(currentDietPlan, 170);

  doc.text(lines, 20, y);

  // Footer

  const pageHeight = doc.internal.pageSize.height;

  doc.setFontSize(10);

  doc.text(
    "Generated by VegSwap AI",

    20,

    pageHeight - 10,
  );

  doc.save("VegSwap_Diet_Report.pdf");
}

document.addEventListener("click", function (e) {
  if (e.target.id === "downloadPdfBtn") {
    downloadDietPDF();
  }
});

// ==========================
// Load Diet History
// ==========================

async function loadDietHistory() {
  const token = localStorage.getItem("token");

  if (!token) return;

  try {
    const response = await fetch(`${API_BASE_URL}/api/diet/history`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await response.json();

    const historyBox = document.getElementById("dietHistory");

    if (!data.success || data.history.length === 0) {
      historyBox.innerHTML = "<p>No Diet History Found.</p>";

      return;
    }

    historyBox.innerHTML = "";

    data.history.forEach((item) => {
      historyBox.innerHTML += `

<div class="history-card">

    <div class="history-header">

        <h3>🍽 Diet #${item.id}</h3>

        <span>
            📅 ${new Date(item.created_at).toLocaleDateString()}
        </span>

    </div>

    <div class="history-details">

        <div class="history-item">

            🔥 <strong>${item.total_calories}</strong> kcal

        </div>

        <div class="history-item">

            💪 <strong>${item.total_protein}</strong> g Protein

        </div>

    </div>

    <button
        class="view-history-btn"
        onclick="viewDiet(${item.id})">

        👁 View Plan

    </button>

</div>

`;
    });
  } catch (err) {
    console.log(err);
  }
}

async function viewDiet(id) {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/diet/history/${id}`,
      {
        headers: {
          Authorization: "Bearer " + token,
        },
      },
    );

    const data = await response.json();

    if (!data.success) {
      alert(data.message);
      return;
    }

    displayDietPlan(data.diet);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } catch (err) {
    console.log(err);

    alert("Unable to load diet history.");
  }
}
loadDietHistory();
