let recipes = [];

// Initialize recipes from localStorage or seed data
function initRecipes() {
  const stored = localStorage.getItem('nourish_recipes');
  if (stored) {
    recipes = JSON.parse(stored);
  } else {
    recipes = [...INITIAL_RECIPES];
    saveRecipesToStorage();
  }
  return recipes;
}

function getRecipes() {
  return recipes;
}

function getRecipeById(id) {
  return recipes.find(r => r.id === id);
}

function saveRecipesToStorage() {
  localStorage.setItem('nourish_recipes', JSON.stringify(recipes));
}

// Add or update a recipe
function saveRecipe(recipeData) {
  if (recipeData.id) {
    // Update existing
    const index = recipes.findIndex(r => r.id === recipeData.id);
    if (index !== -1) {
      recipes[index] = { ...recipes[index], ...recipeData };
    }
  } else {
    // Create new
    const newRecipe = {
      ...recipeData,
      id: 'rec_' + Date.now()
    };
    recipes.push(newRecipe);
  }
  saveRecipesToStorage();
  return recipes;
}

// Delete a recipe
function deleteRecipe(id) {
  recipes = recipes.filter(r => r.id !== id);
  saveRecipesToStorage();
  return recipes;
}

// Render recipe catalog grid
function renderRecipes(container, searchVal = '', categoryVal = 'all', difficultyVal = 'all', onSelectRecipe) {
  container.innerHTML = '';
  
  const filtered = recipes.filter(recipe => {
    // Search filter
    const matchesSearch = !searchVal || 
      recipe.name.toLowerCase().includes(searchVal.toLowerCase()) ||
      recipe.tags.some(t => t.toLowerCase().includes(searchVal.toLowerCase())) ||
      recipe.ingredients.some(i => i.name.toLowerCase().includes(searchVal.toLowerCase()));
      
    // Category filter
    const matchesCategory = categoryVal === 'all' || recipe.category === categoryVal;
    
    // Difficulty filter
    const matchesDifficulty = difficultyVal === 'all' || recipe.difficulty === difficultyVal;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-results-text">No recipes found matching your filters. Try adding a new one!</div>`;
    return;
  }

  filtered.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'glass-card recipe-card';
    card.dataset.id = recipe.id;

    // Use a placeholder if image fails or is empty
    const imgUrl = recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80';

    card.innerHTML = `
      <div class="recipe-card-photo-wrapper">
        <img class="recipe-card-photo" src="${imgUrl}" alt="${recipe.name}" loading="lazy">
        <span class="recipe-card-badge">${recipe.difficulty}</span>
      </div>
      <div class="recipe-card-body">
        <div class="recipe-card-tags">
          <span class="tag-pill" style="background-color: var(--accent-primary-glow); color: var(--accent-primary-hover); font-weight: 700;">${recipe.category}</span>
          ${recipe.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('')}
        </div>
        <h3 class="recipe-card-title">${recipe.name}</h3>
        <div class="recipe-card-meta">
          <span><i data-lucide="clock"></i> ${recipe.prepTime + recipe.cookTime} mins</span>
          <span><i data-lucide="users"></i> ${recipe.servings} serving${recipe.servings > 1 ? 's' : ''}</span>
        </div>
        <div class="recipe-card-footer">
          <div class="recipe-card-cal"><span>${recipe.calories}</span> kcal</div>
          <button class="btn btn-secondary btn-sm btn-view-detail">View Details</button>
        </div>
      </div>
    `;

    // Event listener
    card.querySelector('.btn-view-detail').addEventListener('click', () => onSelectRecipe(recipe.id));
    card.querySelector('.recipe-card-title').addEventListener('click', () => onSelectRecipe(recipe.id));

    container.appendChild(card);
  });

  // Re-run Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Render recipe detail modal
function populateRecipeDetail(recipe, container, onEdit, onDelete, onAddToPlan) {
  const imgUrl = recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80';
  
  container.innerHTML = `
    <div class="recipe-detail-img-banner">
      <img class="recipe-detail-img" src="${imgUrl}" alt="${recipe.name}">
      <div class="recipe-detail-overlay"></div>
      <div class="recipe-detail-banner-content">
        <span class="recipe-card-badge mb-sm" style="display: inline-block;">${recipe.category}</span>
        <h2 class="recipe-detail-title">${recipe.name}</h2>
        <div class="recipe-card-tags">
          ${recipe.tags.map(tag => `<span class="tag-pill" style="background: rgba(255,255,255,0.15); color: white;">${tag}</span>`).join('')}
        </div>
      </div>
    </div>
    
    <div class="recipe-detail-main">
      <div class="recipe-detail-stats">
        <div class="stat-item">
          <span class="val">${recipe.prepTime}m</span>
          <span class="lbl">Prep Time</span>
        </div>
        <div class="stat-item">
          <span class="val">${recipe.cookTime}m</span>
          <span class="lbl">Cook Time</span>
        </div>
        <div class="stat-item">
          <span class="val">${recipe.servings}</span>
          <span class="lbl">Servings</span>
        </div>
        <div class="stat-item">
          <span class="val">${recipe.difficulty}</span>
          <span class="lbl">Difficulty</span>
        </div>
      </div>

      <div class="recipe-detail-stats" style="margin-bottom: 24px; background: rgba(124, 58, 237, 0.05); border-color: var(--accent-primary-glow);">
        <div class="stat-item">
          <span class="val" style="color: var(--accent-primary-hover)">${recipe.calories} kcal</span>
          <span class="lbl">Calories</span>
        </div>
        <div class="stat-item">
          <span class="val" style="color: var(--protein-color)">${recipe.protein}g</span>
          <span class="lbl">Protein</span>
        </div>
        <div class="stat-item">
          <span class="val" style="color: var(--carbs-color)">${recipe.carbs}g</span>
          <span class="lbl">Carbs</span>
        </div>
        <div class="stat-item">
          <span class="val" style="color: var(--fat-color)">${recipe.fat}g</span>
          <span class="lbl">Fat</span>
        </div>
      </div>

      <div class="recipe-detail-grid">
        <div class="detail-ingredients-section">
          <h3>Ingredients</h3>
          <div class="ingredients-checklist">
            ${recipe.ingredients.map(ing => `
              <div class="ing-check-row">
                <span class="ing-name">• ${ing.name}</span>
                <span class="ing-amount">${ing.amount} ${ing.unit}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="detail-instructions-section">
          <h3>Instructions</h3>
          <ol>
            ${recipe.instructions.map(inst => `<li>${inst}</li>`).join('')}
          </ol>
        </div>
      </div>

      <div class="recipe-detail-actions">
        <div class="actions-left">
          <button class="btn btn-secondary btn-edit-recipe"><i data-lucide="edit-3" class="icon-sm"></i> Edit</button>
          <button class="btn btn-danger btn-delete-recipe"><i data-lucide="trash-2" class="icon-sm"></i> Delete</button>
        </div>
        <button class="btn btn-primary btn-add-plan-recipe"><i data-lucide="calendar" class="icon-sm"></i> Add to Planner</button>
      </div>
    </div>
  `;

  // Attach event handlers
  container.querySelector('.btn-edit-recipe').addEventListener('click', () => onEdit(recipe.id));
  container.querySelector('.btn-delete-recipe').addEventListener('click', () => {
    if (confirm(`Are you sure you want to delete "${recipe.name}"?`)) {
      onDelete(recipe.id);
    }
  });
  container.querySelector('.btn-add-plan-recipe').addEventListener('click', () => onAddToPlan(recipe.id));

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
