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

// ===============================
// ELEMENTS
// ===============================

const calculateBtn = document.getElementById("calculateBtn");

const loadingBox = document.getElementById("loadingBox");
const resultSection = document.getElementById("resultSection");

const comparisonSection = document.getElementById("comparisonSection");
const nutritionTableSection = document.getElementById("nutritionTableSection");
const recommendationSection = document.getElementById("recommendationSection");

// Inputs
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const ageInput = document.getElementById("age");

const genderInput = document.getElementById("gender");
const activityInput = document.getElementById("activity");
const goalInput = document.getElementById("goal");

const foodInput = document.getElementById("food");
const quantityInput = document.getElementById("quantity");
const convertBtn = document.getElementById("convertBtn");

let replacementFoods = [];

// Result Elements
const bmiValue = document.getElementById("bmiValue");
const bmiCategory = document.getElementById("bmiCategory");

const calorieValue = document.getElementById("calorieValue");
const proteinValue = document.getElementById("proteinValue");

const alternativeValue = document.getElementById("alternativeValue");
const proteinMatchValue = document.getElementById("proteinMatchValue");
const calorieMatchValue = document.getElementById("calorieMatchValue");
const vegQuantityValue = document.getElementById("vegQuantityValue");
const inputQuantityValue = document.getElementById("inputQuantityValue");
const converterResult = document.getElementById("converterResult");

// ==========================================
// AI COMPARISON ELEMENTS
// ==========================================

const compareNonVeg = document.getElementById("compareNonVeg");
const compareVeg = document.getElementById("compareVeg");

const compareInputQty = document.getElementById("compareInputQty");
const compareVegQty = document.getElementById("compareVegQty");

const tableFiberNV = document.getElementById("tableFiberNV");
const tableFiberVeg = document.getElementById("tableFiberVeg");

const tableCarbsNV = document.getElementById("tableCarbsNV");
const tableCarbsVeg = document.getElementById("tableCarbsVeg");

const tableIronNV = document.getElementById("tableIronNV");
const tableIronVeg = document.getElementById("tableIronVeg");

const tableCalciumNV = document.getElementById("tableCalciumNV");
const tableCalciumVeg = document.getElementById("tableCalciumVeg");

const tableB12NV = document.getElementById("tableB12NV");
const tableB12Veg = document.getElementById("tableB12Veg");

const aiRecommendation = document.getElementById("aiRecommendation");

// Greeting
const greetingText = document.getElementById("greetingText");

resultSection.style.display = "none";
loadingBox.style.display = "none";

// ==========================================
// BUTTON CLICK EVENT
// ==========================================

calculateBtn.addEventListener("click", calculateReport);
convertBtn.addEventListener("click", convertFood);
loadReplacementFoods();
// ===============================
// MAIN FUNCTION
// ===============================

async function calculateReport() {
  // Hide previous result
  resultSection.style.display = "none";

  // Show loading
  loadingBox.style.display = "block";

  // Get Values
  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);
  const name = document.getElementById("fullName").value.trim();
  const age = Number(ageInput.value);

  const gender = genderInput.value;
  const activity = activityInput.value;
  const goal = goalInput.value;

  const food = foodInput.value;
  const quantity = Number(quantityInput.value);

  // Validation

  if (!name || !height || !weight || !age || !food || !quantity) {
    loadingBox.style.display = "none";

    alert("Please fill all required fields.");

    return;
  }

  console.log("Height :", height);
  console.log("Weight :", weight);
  console.log("Age :", age);
  console.log("Gender :", gender);
  console.log("Activity :", activity);
  console.log("Goal :", goal);
  console.log("Food :", food);
  console.log("Quantity :", quantity);

  // Fake AI Delay

  setTimeout(async () => {
    loadingBox.style.display = "none";
    resultSection.style.display = "block";

    calculateBMI(height, weight);
    calculateCalories(weight, activity);
    calculateProtein(weight, goal);
    await calculateAlternative(food, quantity);
    saveUserData(name, height, weight, age, gender, activity, goal);
    console.log("Redirecting...");
    // window.location.href = "../Diet-Recommendation/diet.html";

    resultSection.scrollIntoView({
      behavior: "smooth",
    });
    console.log("Calculator Ready");
  }, 2000);
}
// ==========================================
// BMI CALCULATION
// ==========================================

function calculateBMI(height, weight) {
  const bmi = weight / ((height / 100) * (height / 100));

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  bmiValue.textContent = bmi.toFixed(1);

  bmiCategory.textContent = category;
}

// ==========================================
// CALORIE CALCULATION
// ==========================================

function calculateCalories(weight, activity) {
  let calories = 0;

  if (activity === "Sedentary") {
    calories = weight * 25;
  } else if (activity === "Moderately Active") {
    calories = weight * 30;
  } else {
    calories = weight * 35;
  }

  calorieValue.textContent = Math.round(calories) + " kcal";
}

// ==========================================
// PROTEIN CALCULATION
// ==========================================

function calculateProtein(weight, goal) {
  let protein = 0;

  if (goal === "Weight Loss") {
    protein = weight * 1.8;
  } else if (goal === "Weight Gain") {
    protein = weight * 2;
  } else {
    protein = weight * 1.5;
  }

  proteinValue.textContent = Math.round(protein) + " g";
}

// ==========================================
// VEG CONVERTER
// ==========================================

async function calculateAlternative(food, quantity) {
  try {
    converterResult.style.display = "none";

    const response = await fetch(
      `${API_BASE_URL}/api/replacement/${encodeURIComponent(food)}?quantity=${quantity}`,
    );

    const data = await response.json();
    console.log(data);

    if (!data.success) {
      alert("No replacement found.");

      return;
    }

    // ============================
    // Result Card
    // ============================

    alternativeValue.textContent = data.vegFood;

    // ============================
    // Comparison Card
    // ============================

    compareNonVeg.textContent = data.nonVegFood;

    compareVeg.textContent = data.vegFood;

    compareInputQty.textContent = data.inputQuantity + " g";

    compareVegQty.textContent = data.requiredVegQuantity + " g";

    // ============================
    // Nutrition Table
    // ============================

    // Protein
    tableProteinNV.textContent = data.proteinMatched + " g";
    tableProteinVeg.textContent = data.proteinMatched + " g";

    // Calories
    tableCalorieNV.textContent = data.calories + " kcal";
    tableCalorieVeg.textContent = data.vegCalories + " kcal";

    // Fat
    tableFatNV.textContent = data.nonVegFat + " g";
    tableFatVeg.textContent = data.vegFat + " g";

    // Carbohydrates
    tableCarbsNV.textContent = data.nonVegCarbs + " g";
    tableCarbsVeg.textContent = data.vegCarbs + " g";

    // Fiber
    tableFiberNV.textContent = data.nonVegFiber + " g";
    tableFiberVeg.textContent = data.vegFiber + " g";

    // Iron
    tableIronNV.textContent = data.nonVegIron + " mg";
    tableIronVeg.textContent = data.vegIron + " mg";

    // Calcium
    tableCalciumNV.textContent = data.nonVegCalcium + " mg";
    tableCalciumVeg.textContent = data.vegCalcium + " mg";

    // Vitamin B12
    tableB12NV.textContent = data.nonVegB12 + " µg";
    tableB12Veg.textContent = data.vegB12 + " µg";

    // ============================
    // AI Recommendation
    // ============================

    const proteinMatchPercent = data.proteinMatchPercent;

    const calorieDifference = data.vegCalories - data.calories;

    const calorieText =
      calorieDifference >= 0 ? `+${calorieDifference}` : calorieDifference;

    const bestForList = data.bestFor
      .split(",")
      .map((item) => `<li>✔ ${item.trim()}</li>`)
      .join("");

    aiRecommendation.innerHTML = `
<div class="ai-report">

<h3>🤖 AI Analysis Result</h3>

<p>
<strong>${data.vegFood}</strong>
is one of the best vegetarian alternatives for
<strong>${data.nonVegFood}</strong>.
Approximately
<strong>${data.requiredVegQuantity} g</strong>
provides nearly the same
<strong>${data.proteinMatched} g protein</strong>.
</p>

<hr>

<p>⭐⭐ <strong>Protein Match :</strong> ${proteinMatchPercent}%</p>

<p>🌱 <strong>Sustainability Score :</strong> ${data.sustainabilityScore}%</p>

<p>🔥 <strong>Calories Difference :</strong> ${calorieText} kcal</p>

<div style="margin-top:15px;">
<strong>💪 Best For :</strong>

<ul style="margin-top:8px;">
${bestForList}
</ul>
</div>

</div>
`;

    converterResult.style.display = "block";
    comparisonSection.style.display = "block";
    nutritionTableSection.style.display = "block";
    recommendationSection.style.display = "block";
  } catch (err) {
    console.log(err);

    alert("Server Error");
    converterResult.style.display = "none";
    comparisonSection.style.display = "none";
    nutritionTableSection.style.display = "none";
    recommendationSection.style.display = "none";
  }
}

async function convertFood() {
  console.log("Convert Button Clicked");
  const food = foodInput.value;
  const quantity = Number(quantityInput.value);

  if (!food || !quantity) {
    alert("Please select food and quantity.");
    return;
  }

  await calculateAlternative(food, quantity);
}

// ==========================================
// SAVE USER DATA (localStorage)
// ==========================================

function saveUserData(name, height, weight, age, gender, activity, goal) {
  const userData = {
    name,
    age,
    gender,
    height,
    weight,
    activity,
    goal,

    bmi: bmiValue.textContent,
    calories: calorieValue.textContent,
    protein: proteinValue.textContent,
    alternative: alternativeValue.textContent,
  };

  localStorage.setItem("userHealthData", JSON.stringify(userData));

  console.log("User Data Saved");

  updateGreeting(name, age, goal);

  updateEcoBenefits(alternativeValue.textContent);
}

// ==========================================
// GREETING CARD
// ==========================================

function updateGreeting(name, age, goal) {
  greetingText.innerHTML = `

        Hello ${name} 👋

        <br><br>

        <span style="font-size:18px">

        Age : ${age}

        <br>

        Goal : ${goal}

        <br><br>

        Your Health Report is Ready ✅

        </span>

    `;
}

// ==========================================
// ECO BENEFITS
// ==========================================

function updateEcoBenefits(alternative) {
  const ecoText = document.getElementById("ecoBenefit");

  switch (alternative) {
    case "Soya Chunks":
      ecoText.textContent = "🌱 Saves water and reduces carbon emissions.";

      break;

    case "Tofu":
      ecoText.textContent = "🌱 Excellent sustainable protein source.";

      break;

    case "Paneer":
      ecoText.textContent =
        "🌱 Vegetarian protein with lower environmental impact.";

      break;

    case "Lentils":
      ecoText.textContent = "🌱 Rich in protein and eco-friendly.";

      break;

    default:
      ecoText.textContent =
        "🌱 Choose plant-based foods for a healthier planet.";
  }
}

// ==========================================
// LOAD NON-VEG FOODS
// ==========================================

async function loadReplacementFoods() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/replacement`);

    const data = await response.json();

    if (!data.success) return;

    replacementFoods = data.foods;

    foodInput.innerHTML = "";

    replacementFoods.forEach((food) => {
      foodInput.innerHTML += `
        <option value="${food.non_veg_food}">
          ${food.non_veg_food}
        </option>
      `;
    });
  } catch (err) {
    console.log(err);
  }
}
