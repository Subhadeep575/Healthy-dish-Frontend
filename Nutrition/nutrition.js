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




const foodSearch = document.getElementById("foodSearch");
const searchFoodBtn = document.getElementById("searchFoodBtn");

const caloriesValue = document.getElementById("caloriesValue");
const proteinValue = document.getElementById("proteinValue");
const carbsValue = document.getElementById("carbsValue");
const fatValue = document.getElementById("fatValue");
const fiberValue = document.getElementById("fiberValue");

const foodImage = document.getElementById("foodImage");

const foodDescription = document.getElementById("foodDescription");

const foodTip = document.getElementById("foodTip");

const searchSuggestions = document.getElementById("searchSuggestions");

const benefitsList = document.getElementById("benefitsList");
const avoidList = document.getElementById("avoidList");
const alternativeList = document.getElementById("alternativeList");
const vitaminContainer = document.getElementById("vitaminContainer");

const proteinBar = document.getElementById("proteinBar");
const carbsBar = document.getElementById("carbsBar");
const fatBar = document.getElementById("fatBar");
const fiberBar = document.getElementById("fiberBar");

const proteinPercent = document.getElementById("proteinPercent");
const carbsPercent = document.getElementById("carbsPercent");
const fatPercent = document.getElementById("fatPercent");
const fiberPercent = document.getElementById("fiberPercent");
const relatedFoods = document.getElementById("relatedFoods");
const popularContainer = document.getElementById("popularFoodsContainer");
const recentSearchList = document.getElementById("recentSearchList");

let allFoods = [];
let recentFoods = [];

async function loadFoods() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/nutrition`);

    const data = await response.json();

    if (!data.success) return;

    allFoods = data.foods;

    showPopularFoods();

    if (allFoods.length > 0) {
      updateFood(allFoods[0]);

      foodSearch.value = allFoods[0].name;

      updateRecentSearch(allFoods[0].name);
    }
  } catch (err) {
    console.log(err);
  }
}

function showPopularFoods() {
  popularContainer.innerHTML = "";

  allFoods.slice(0, 8).forEach((food) => {
    popularContainer.innerHTML += `
      <div class="popular-card" data-food="${food.name}">
        <img
          src= ${food.image}
          alt=""
        />
        <h4>${food.name}</h4>
        <p>${food.calories} kcal</p>
      </div>
    `;
  });

  document.querySelectorAll(".popular-card").forEach((card) => {
    card.addEventListener("click", () => {
      const foodName = card.dataset.food;

      const selectedFood = allFoods.find((item) => item.name === foodName);

      if (selectedFood) {
        updateFood(selectedFood);
        foodSearch.value = selectedFood.name;
        updateRecentSearch(selectedFood.name);
      }
    });
  });
}

function updateRecentSearch(foodName) {
  recentFoods = recentFoods.filter((item) => item !== foodName);

  recentFoods.unshift(foodName);

  if (recentFoods.length > 5) {
    recentFoods.pop();
  }

  recentSearchList.innerHTML = "";

  recentFoods.forEach((item) => {
    recentSearchList.innerHTML += `
            <div class="recent-item">${item}</div>
        `;
  });

  document.querySelectorAll(".recent-item").forEach((card) => {
    card.addEventListener("click", () => {
      const food = card.textContent.trim().toLowerCase();

      const selectedFood = allFoods.find(
        (item) => item.name.toLowerCase() === food,
      );

      if (selectedFood) {
        updateFood(selectedFood);
      }
    });
  });
}

function animateBar(bar, value) {
  bar.style.width = "0%";

  setTimeout(() => {
    bar.style.width = value + "%";
  }, 100);
}

function animateNumber(element, target) {
  let current = 0;

  const increment = Math.max(1, target / 40);

  const timer = setInterval(() => {
    current += increment;

    if (current >= target) {
      current = target;

      clearInterval(timer);
    }

    element.textContent = Math.round(current) + "%";
  }, 20);
}

function updateProgress(food) {
  const protein = Math.min((food.protein || 0) * 4, 100);

  const carbs = Math.min(food.carbs || 0, 100);

  const fat = Math.min((food.fat || 0) * 4, 100);

  const fiber = Math.min((food.fiber || 0) * 10, 100);

  animateBar(proteinBar, protein);

  animateBar(carbsBar, carbs);

  animateBar(fatBar, fat);

  animateBar(fiberBar, fiber);

  animateNumber(proteinPercent, protein);

  animateNumber(carbsPercent, carbs);

  animateNumber(fatPercent, fat);

  animateNumber(fiberPercent, fiber);
}

function updateBadges(items) {
  vitaminContainer.innerHTML = "";

  if (!items) items = [];

  if (typeof items === "string") {
    items = items.replace(/[{}"]/g, "").split(",");
  }

  if (items.length === 0) {
    vitaminContainer.innerHTML = `<span class="vitamin-badge">No Data</span>`;
    return;
  }

  items.forEach((item) => {
    vitaminContainer.innerHTML += `
      <span class="vitamin-badge">
        ${item.trim()}
      </span>
    `;
  });
}

function updateList(element, items) {
  element.innerHTML = "";

  if (!items) items = [];

  if (typeof items === "string") {
    items = items.replace(/[{}"]/g, "").split(",");
  }

  if (items.length === 0) {
    element.innerHTML = "<li>No information available.</li>";
    return;
  }

  items.forEach((item) => {
    element.innerHTML += `<li>${item.trim()}</li>`;
  });
}

function updateFood(food) {
  proteinValue.textContent = food.protein || 0;
  caloriesValue.textContent = food.calories || 0;
  carbsValue.textContent = food.carbs || 0;
  fatValue.textContent = food.fat || 0;
  fiberValue.textContent = food.fiber || 0;
  foodImage.src =
    food.image ||
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop";
  foodDescription.textContent = food.description || "No description available.";
  foodTip.textContent = food.tip || "Eat a balanced diet and stay hydrated.";
  updateList(benefitsList, food.benefits || []);
  updateList(avoidList, food.avoid || []);
  updateList(alternativeList, food.alternatives || []);
  updateBadges(food.vitamins || []);
  updateProgress(food);

  relatedFoods.innerHTML = "";

  const related = allFoods
    .filter(
      (item) => item.category === food.category && item.name !== food.name,
    )
    .slice(0, 4);

  related.forEach((item) => {
    relatedFoods.innerHTML += `
    <div class="related-item">
      ${item.name}
    </div>
  `;
  });

  document.querySelectorAll(".related-item").forEach((card) => {
    card.addEventListener("click", () => {
      const selectedFood = allFoods.find(
        (food) => food.name === card.textContent.trim(),
      );

      if (selectedFood) {
        updateFood(selectedFood);

        foodSearch.value = selectedFood.name;

        updateRecentSearch(selectedFood.name);
      }
    });
  });
}

searchFoodBtn.addEventListener("click", async () => {
  const keyword = foodSearch.value.trim();

  if (!keyword) return;

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/nutrition/${encodeURIComponent(keyword)}`,
    );

    const data = await response.json();

    if (!data.success) {
      alert("Food not found.");
      return;
    }

    updateFood(data.food);

    updateRecentSearch(data.food.name);
  } catch (err) {
    console.log(err);
  }
});

foodSearch.addEventListener("input", () => {
  const keyword = foodSearch.value.trim().toLowerCase();

  searchSuggestions.innerHTML = "";

  if (!keyword) {
    searchSuggestions.style.display = "none";

    return;
  }

  const result = allFoods.filter((food) =>
    food.name.toLowerCase().includes(keyword),
  );

  result.forEach((food) => {
    const div = document.createElement("div");

    div.className = "search-item";

    div.textContent = food.name;

    div.addEventListener("click", () => {
      foodSearch.value = food.name;

      updateFood(food);

      updateRecentSearch(food.name);

      searchSuggestions.style.display = "none";
    });

    searchSuggestions.appendChild(div);
  });

  searchSuggestions.style.display = result.length ? "block" : "none";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".food-search-box")) {
    searchSuggestions.style.display = "none";
  }
});

loadFoods();
