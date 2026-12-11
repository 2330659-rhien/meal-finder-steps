// ===== Meal Finder - TheMealDB search =====
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// DOM elements
const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const countInput = document.getElementById("count-input");
const resultsDiv = document.getElementById("results");
const statusDiv = document.getElementById("status");
const loadingDiv = document.getElementById("loading");
const showAllBtn = document.getElementById("show-all-btn");

// All meals from the latest search
let allMeals = [];
// How many meals are currently shown
let shownCount = 0;

document.getElementById("year").textContent = new Date().getFullYear();

// ----- Search -----
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = searchInput.value.trim();
  const count = parseInt(countInput.value, 10);

  // Erase previous results and go to top of page
  clearResults();
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (text === "") {
    showMessage("Please type a meal name to search.", "warning");
    return;
  }
  if (isNaN(count) || count < 1) {
    showMessage("Please enter how many results you want (1 or more).", "warning");
    return;
  }

  loadingDiv.classList.remove("d-none");

  try {
    // Replace "typedtext" with the actual typed words
    const response = await fetch(API_URL + encodeURIComponent(text));
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();

    allMeals = data.meals || []; // API returns meals: null when nothing found

    if (allMeals.length === 0) {
      showMessage(`No meals found for "<strong>${escapeHtml(text)}</strong>". Try another word.`, "danger");
      return;
    }

    // Show only as many as the user asked for
    displayMeals(allMeals.slice(0, count));
    shownCount = Math.min(count, allMeals.length);
    updateStatus(text);

    // SHOW ALL only if more meals are hidden
    if (allMeals.length > shownCount) {
      showAllBtn.classList.remove("d-none");
    }
  } catch (error) {
    console.error(error);
    showMessage("Something went wrong while fetching meals. Please check your connection and try again.", "danger");
  } finally {
    loadingDiv.classList.add("d-none");
  }
});

// ----- SHOW ALL -----
showAllBtn.addEventListener("click", () => {
  displayMeals(allMeals.slice(shownCount)); // rest of the meals
  shownCount = allMeals.length;
  showAllBtn.classList.add("d-none");
  updateStatus(searchInput.value.trim());
});

// ----- Helpers -----
function displayMeals(meals) {
  meals.forEach((meal) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4";
    col.innerHTML = `
      <div class="card meal-card h-100 shadow-sm">
        <img src="${meal.strMealThumb}" class="card-img-top" alt="${escapeHtml(meal.strMeal)}" loading="lazy">
        <div class="card-body d-flex flex-column">
          <span class="badge bg-warning text-dark align-self-start mb-2">ID: ${meal.idMeal}</span>
          <h5 class="card-title fw-bold">${escapeHtml(meal.strMeal)}</h5>
          <p class="mb-1"><strong>Meal name:</strong> ${escapeHtml(meal.strMeal)}</p>
          <p class="text-muted small mb-3">
            <i class="bi bi-tag"></i> ${escapeHtml(meal.strCategory || "N/A")}
            &nbsp;|&nbsp;
            <i class="bi bi-geo-alt"></i> ${escapeHtml(meal.strArea || "N/A")}
          </p>
          <h6 class="fw-semibold">Cooking Instructions</h6>
          <p class="instructions text-secondary">${escapeHtml(meal.strInstructions || "No instructions available.")}</p>
        </div>
      </div>`;
    resultsDiv.appendChild(col);
  });
}

function updateStatus(text) {
  statusDiv.innerHTML = `
    <p class="text-muted mb-0">
      Showing <strong>${shownCount}</strong> of <strong>${allMeals.length}</strong>
      meal(s) for "<strong>${escapeHtml(text)}</strong>"
    </p>`;
}

function clearResults() {
  resultsDiv.innerHTML = "";
  statusDiv.innerHTML = "";
  showAllBtn.classList.add("d-none");
  allMeals = [];
  shownCount = 0;
}

function showMessage(html, type) {
  statusDiv.innerHTML = `<div class="alert alert-${type} mb-0">${html}</div>`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
