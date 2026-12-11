// ===== Meal Finder - TheMealDB search =====
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// DOM elements
const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsDiv = document.getElementById("results");

document.getElementById("year").textContent = new Date().getFullYear();

// ----- Search -----
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = searchInput.value.trim();
    if (!text) return;


  // Replace "typedtext" with the actual typed words
  const response = await fetch(API_URL + encodeURIComponent(text));
  const data = await response.json();
  const meals = data.meals || [];

  displayMeals(meals);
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
