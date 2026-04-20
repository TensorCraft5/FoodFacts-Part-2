// -------------------------------
// Recipe Data (DO NOT MUTATE)
// -------------------------------
const recipes = [
  { name: "Pasta", difficulty: "EASY", time: 20 },
  { name: "Biryani", difficulty: "HARD", time: 60 },
  { name: "Sandwich", difficulty: "EASY", time: 10 },
  { name: "Fried Rice", difficulty: "MEDIUM", time: 30 },
  { name: "Salad", difficulty: "EASY", time: 15 },
  { name: "Pizza", difficulty: "MEDIUM", time: 45 },
  { name: "Soup", difficulty: "EASY", time: 25 },
  { name: "Burger", difficulty: "MEDIUM", time: 35 }
];

// -------------------------------
// State
// -------------------------------
let currentFilter = "ALL";
let currentSort = null;

// -------------------------------
// Pure Filter Functions
// -------------------------------
const filterRecipes = (list, filter) => {
  switch (filter) {
    case "EASY":
    case "MEDIUM":
    case "HARD":
      return list.filter(recipe => recipe.difficulty === filter);
    case "QUICK":
      return list.filter(recipe => recipe.time < 30);
    default:
      return list;
  }
};

// -------------------------------
// Pure Sort Functions
// -------------------------------
const sortRecipes = (list, sortType) => {
  const copy = [...list]; // avoid mutation

  if (sortType === "NAME") {
    return copy.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortType === "TIME") {
    return copy.sort((a, b) => a.time - b.time);
  }

  return copy;
};

// -------------------------------
// Central Display Function
// -------------------------------
function updateDisplay() {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
}

// -------------------------------
// Render Function
// -------------------------------
function renderRecipes(list) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  list.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
    `;

    container.appendChild(card);
  });
}

// -------------------------------
// Button Handlers
// -------------------------------
function setFilter(filter) {
  currentFilter = filter;
  updateDisplay();
}

function setSort(sortType) {
  currentSort = sortType;
  updateDisplay();
}

// Initial Render
updateDisplay();
