let editRow = null;
let editFoodId = null;
let isEditing = false;

const API_URL = `${API_BASE_URL}/api/foods`;
const token = localStorage.getItem("token");
let foods = [];

const foodTable = document.getElementById("foodTableBody");
const addFoodBtn = document.getElementById("addFoodBtn");
const modal = document.getElementById("foodModal");
const closeModal = document.querySelector(".close-modal");
const foodForm = document.getElementById("foodForm");
const foodTableBody = document.getElementById("foodTableBody");
const searchFood = document.getElementById("searchFood");
const categoryFilter = document.getElementById("categoryFilter");

async function loadFoods() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await response.json();

    foods = data;

    renderFoods();
  } catch (error) {
    console.log(error);
  }
}

loadFoods();

function renderFoods(foodList = foods) {
  foodTableBody.innerHTML = "";

  foodList.forEach((food) => {
    foodTableBody.innerHTML += `

        <tr data-id="${food.id}">

            <td>

                <img src="${food.image}" width="60">

            </td>

            <td>${food.name}</td>

            <td>${food.category}</td>

            <td>${food.calories}</td>

            <td>${food.protein} g</td>

            <td>

                <div class="action-buttons">

                    <button class="edit-btn">

                        <i class="fa-solid fa-pen"></i>

                        Edit

                    </button>

                    <button class="delete-btn">

                        <i class="fa-solid fa-trash"></i>

                        Delete

                    </button>

                </div>

            </td>

        </tr>

        `;
  });

  addEditEvents();
  addDeleteEvents();
}

searchFood.addEventListener("keyup", () => {
  const value = searchFood.value.toLowerCase();

  const filtered = foods.filter((food) => {
    return food.name.toLowerCase().includes(value);
  });

  renderFoods(filtered);
});

categoryFilter.addEventListener("change", () => {
  const category = categoryFilter.value;

  if (category == "All") {
    renderFoods();

    return;
  }

  const filtered = foods.filter((food) => {
    return food.category == category;
  });

  renderFoods(filtered);
});

function addDeleteEvents() {
  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach((button) => {
    button.onclick = async function () {
      if (!confirm("Delete this food?")) return;

      const id = button.closest("tr").dataset.id;

      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",

          headers: {
            Authorization: "Bearer " + token,
          },
        });

        const data = await response.json();

        alert(data.message);

        loadFoods();
      } catch (error) {
        console.log(error);
      }
    };
  });
}

function addEditEvents() {
  const editButtons = document.querySelectorAll(".edit-btn");

  editButtons.forEach((button) => {
    button.onclick = function () {
      editRow = button.closest("tr");

      isEditing = true;

      modal.classList.add("active");

      document.getElementById("foodName").value = editRow.cells[1].textContent;

      document.getElementById("foodCategory").value =
        editRow.cells[2].textContent;

      document.getElementById("foodCalories").value =
        editRow.cells[3].textContent;

      document.getElementById("foodProtein").value =
        editRow.cells[4].textContent.replace(" g", "");

      document.getElementById("foodImage").value =
        editRow.cells[0].querySelector("img").src;
    };
  });
}

addFoodBtn.addEventListener("click", () => {
  modal.classList.add("active");
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

foodForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("foodName").value;

  const category = document.getElementById("foodCategory").value;

  const calories = document.getElementById("foodCalories").value;

  const protein = document.getElementById("foodProtein").value;

  const image = document.getElementById("foodImage").value;

  const foodData = {
    name,

    category,

    calories,

    protein,

    image,
  };

  if (isEditing) {
    const id = editRow.dataset.id;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",

          Authorization: "Bearer " + token,
        },

        body: JSON.stringify(foodData),
      });

      const data = await response.json();

      alert(data.message);

      modal.classList.remove("active");

      foodForm.reset();

      isEditing = false;

      loadFoods();

      return;
    } catch (error) {
      console.log(error);
    }
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization: "Bearer " + token,
      },

      body: JSON.stringify(foodData),
    });

    const data = await response.json();

    alert(data.message);

    modal.classList.remove("active");

    foodForm.reset();

    loadFoods();
  } catch (error) {
    console.log(error);
  }
});
