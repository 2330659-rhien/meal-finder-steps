// ===== Meal Finder - TheMealDB search =====
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// DOM elements
const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const countInput = document.getElementById("count-input");
const resultsDiv = document.getElementById("results");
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

  // Replace "typedtext" with the actual typed words
  const response = await fetch(API_URL + encodeURIComponent(text));
  const data = await response.json();
  allMeals = data.meals || [];

  // Show only as many as the user asked for
  displayMeals(allMeals.slice(0, count));
  shownCount = Math.min(count, allMeals.length);
    const safeCount = count > 0 ? count : 1;
      displayMeals(allMeals.slice(0, safeCount));
  shownCount = Math.min(safeCount, allMeals.length);



  // SHOW ALL only if more meals are hidden
  if (allMeals.length > shownCount) {
    showAllBtn.classList.remove("d-none");
  }
});

// ----- SHOW ALL -----
showAllBtn.addEventListener("click", () => {
  displayMeals(allMeals.slice(shownCount)); // rest of the meals
  shownCount = allMeals.length;
  showAllBtn.classList.add("d-none");
});

// ----- Helpers -----
function displayMeals(meals) {
  meals.forEach((meal) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4";
    col.innerHTML = `
      <div class="card meal-card h-100 shadow-sm">
        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
        <div class="card-body">
          <span class="badge bg-warning text-dark mb-2">ID: ${meal.idMeal}</span>
          <h5 class="card-title fw-bold">${meal.strMeal}</h5>
          <p class="mb-1"><strong>Meal name:</strong> ${meal.strMeal}</p>
          <h6 class="fw-semibold">Cooking Instructions</h6>
          <p class="instructions text-secondary">${meal.strInstructions}</p>
        </div>
      </div>`;
    resultsDiv.appendChild(col);
  });
}
