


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






const API_URL = `${API_BASE_URL}/api/users`;

const DASHBOARD_API = `${API_BASE_URL}/api/dashboard/stats`;

const token = localStorage.getItem("token");

if (!token) {
  alert("Please Login First");

  window.location.href = "../Login/login.html";
}

const searchUser = document.getElementById("searchUser");
const blockButtons = document.querySelectorAll(".block-btn");
const deleteButtons = document.querySelectorAll(".delete-btn");
const editButtons = document.querySelectorAll(".edit-btn");
const modal = document.getElementById("userModal");
const userTable = document.getElementById("userTableBody");
const logoutBtn = document.getElementById("logoutBtn");


async function loadActivities() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/activities/admin`, {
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
          <i class="fa-solid fa-clock-rotate-left"></i>

          <div>
            <h4>${item.activity}</h4>

            <p>${item.name} • ${item.details}</p>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
}


async function loadDashboardStats() {
  try {
    const response = await fetch(DASHBOARD_API, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await response.json();

    document.getElementById("totalUsers").textContent = data.users;

    document.getElementById("totalFoods").textContent = data.foods;

    document.getElementById("totalPlans").textContent = data.dietPlans;

    document.getElementById("totalFeedback").textContent = data.feedback;
  } catch (error) {
    console.log(error);
  }
}

async function loadUsers() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const users = await response.json();

    renderUsers(users);
  } catch (error) {
    console.log(error);
  }
}

function renderUsers(users) {
  userTable.innerHTML = "";

  users.forEach((user) => {
    userTable.innerHTML += `

      <tr>

        <td>${user.name}</td>

        <td>${user.email}</td>

        <td>${user.role}</td>

        <td>

          <span class="status ${user.status === "Active" ? "active" : "inactive"}">

            ${user.status}

          </span>

        </td>

        <td>

          <button class="edit-btn" data-id="${user.id}">

            Edit

          </button>

          <button class="block-btn" data-id="${user.id}">

            ${user.status === "Active" ? "Block" : "Unblock"}

          </button>

          <button class="delete-btn" data-id="${user.id}">

            Delete

          </button>

        </td>

      </tr>

    `;
  });

  updateUserCount();
}

document.getElementById("saveUser").onclick = async () => {
  const name = document.getElementById("userName").value;

  const email = document.getElementById("userEmail").value;

  const password = document.getElementById("userPassword").value;

  const role = document.getElementById("userRole").value;

  if (!name || !email || !password) {
    alert("Fill all fields");

    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization: "Bearer " + token,
      },

      body: JSON.stringify({
        name,

        email,

        password,

        role,
      }),
    });

    const data = await response.json();

    alert(data.message);

    modal.classList.remove("show");

    document.getElementById("userName").value = "";

    document.getElementById("userEmail").value = "";

    document.getElementById("userPassword").value = "";

    loadUsers();
    loadRecentUsers();
    loadActivities();
    loadRecentActivities();
  } catch (error) {
    console.log(error);
  }
};

document.getElementById("addUserBtn").onclick = () => {
  modal.classList.add("show");
};

document.getElementById("closeModal").onclick = () => {
  modal.classList.remove("show");
};

function updateUserCount() {
  const total = document.querySelectorAll("#userTableBody tr").length;

  document.getElementById("totalUsers").textContent = total;
}

updateUserCount();

searchUser.addEventListener("keyup", () => {
  const value = searchUser.value.toLowerCase();

  const rows = document.querySelectorAll("#userTableBody tr");

  rows.forEach((row) => {
    const name = row.children[0].textContent.toLowerCase();

    const email = row.children[1].textContent.toLowerCase();

    if (name.includes(value) || email.includes(value)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});



userTable.addEventListener("click", async(e) => {
  const row = e.target.closest("tr");

  if (!row) return;

  // DELETE
  if (e.target.classList.contains("delete-btn")) {
    const id = e.target.dataset.id;

    if (!confirm("Delete this user?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const data = await response.json();

      alert(data.message);

      loadUsers();
      loadRecentUsers();
      loadActivities();
      loadRecentActivities();
    } catch (error) {
      console.log(error);
    }
  }

  // BLOCK
  if (e.target.classList.contains("block-btn")) {
    const id = e.target.dataset.id;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/users/${id}/status`,

        {
          method: "PATCH",

          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );

      const data = await response.json();

      alert(data.message);

      loadUsers();
      loadRecentUsers();
      loadActivities();
      loadRecentActivities();
    } catch (error) {
      console.log(error);
    }
  }

  // EDIT
  if (e.target.classList.contains("edit-btn")) {
    const id = e.target.dataset.id;

    const row = e.target.closest("tr");

    const currentName = row.children[0].textContent;

    const currentEmail = row.children[1].textContent;

    const currentRole = row.children[2].textContent;

    const name = prompt("Edit Name", currentName);

    if (name === null) return;

    const email = prompt("Edit Email", currentEmail);

    if (email === null) return;

    const role = prompt("Edit Role", currentRole);

    if (role === null) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/users/${id}`,

        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",

            Authorization: "Bearer " + token,
          },

          body: JSON.stringify({
            name,

            email,

            role,
          }),
        },
      );

      const data = await response.json();

      alert(data.message);

      loadUsers();
      loadRecentUsers();
      loadActivities();
      loadRecentActivities();
    } catch (error) {
      console.log(error);
    }
  }

});

async function loadRecentUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/users`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const users = await response.json();

    const tbody = document.getElementById("recentUsersBody");

    tbody.innerHTML = "";

    users.slice(0, 5).forEach((user) => {
      tbody.innerHTML += `

            <tr>

                <td>${user.name}</td>

                <td>${user.email}</td>

                <td>${user.role}</td>

                <td>

                    <span class="status ${user.status === "Active" ? "active" : "inactive"}">

                        ${user.status}

                    </span>

                </td>

            </tr>

            `;
    });
  } catch (err) {
    console.log(err);
  }
}

async function loadRecentActivities() {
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
      let timeText = "";

      const created = new Date(item.created_at);

      const now = new Date();

      const diff = Math.floor((now - created) / 1000);

      if (diff < 60) {
        timeText = "Just now";
      } else if (diff < 3600) {
        timeText = Math.floor(diff / 60) + " minutes ago";
      } else if (diff < 86400) {
        timeText = Math.floor(diff / 3600) + " hours ago";
      } else {
        timeText = Math.floor(diff / 86400) + " days ago";
      }

      activityList.innerHTML += `

      <div class="activity-item">

        <i class="fa-solid fa-clock-rotate-left"></i>

        <div>

          <h4>${item.activity}</h4>

          <p>${item.details}</p>

        </div>

        <span>${timeText}</span>

      </div>

      `;
    });
  } catch (error) {
    console.log(error);
  }
}


logoutBtn.addEventListener("click", () => {
  const confirmLogout = confirm("Are you sure you want to logout?");

  if (!confirmLogout) return;

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "../login/login.html";
});

loadActivities();
loadDashboardStats();
loadUsers();
loadRecentUsers();
loadRecentActivities();