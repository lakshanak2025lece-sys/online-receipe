let mealPlan = {};

function initMealPlan() {
  const stored = localStorage.getItem('nourish_mealplan');
  if (stored) {
    mealPlan = JSON.parse(stored);
  } else {
    mealPlan = { ...INITIAL_MEAL_PLAN };
    saveMealPlanToStorage();
  }
  return mealPlan;
}

function getMealPlan() {
  return mealPlan;
}

function saveMealPlanToStorage() {
  localStorage.setItem('nourish_mealplan', JSON.stringify(mealPlan));
}

// Assign recipe to a meal slot
function assignMeal(day, slot, recipeId) {
  if (!mealPlan[day]) {
    mealPlan[day] = { Breakfast: null, Lunch: null, Dinner: null, Snacks: null };
  }
  mealPlan[day][slot] = recipeId;
  saveMealPlanToStorage();
  return mealPlan;
}

// Remove meal from a slot
function unassignMeal(day, slot) {
  if (mealPlan[day]) {
    mealPlan[day][slot] = null;
    saveMealPlanToStorage();
  }
  return mealPlan;
}

// Clear the entire meal plan
function clearMealPlan() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  days.forEach(day => {
    mealPlan[day] = { Breakfast: null, Lunch: null, Dinner: null, Snacks: null };
  });
  saveMealPlanToStorage();
  return mealPlan;
}

// Render weekly planner calendar grid
function renderPlanner(container, onSlotClick, onRecipeClick, onSlotClear) {
  container.innerHTML = '';
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const slots = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  days.forEach(day => {
    const dayPlan = mealPlan[day] || { Breakfast: null, Lunch: null, Dinner: null, Snacks: null };
    
    // Calculate daily aggregates
    let dayCalories = 0;
    let dayProtein = 0;
    let dayCarbs = 0;
    let dayFat = 0;

    slots.forEach(slot => {
      const recipeId = dayPlan[slot];
      if (recipeId) {
        const recipe = getRecipeById(recipeId);
        if (recipe) {
          dayCalories += recipe.calories || 0;
          dayProtein += recipe.protein || 0;
          dayCarbs += recipe.carbs || 0;
          dayFat += recipe.fat || 0;
        }
      }
    });

    const dayCard = document.createElement('div');
    dayCard.className = 'glass-card planner-day-card';
    
    // Build day card structure
    dayCard.innerHTML = `
      <div class="planner-day-header">
        <div class="day-title-info">
          <span class="day-name">${day}</span>
          <span class="day-totals">Total: <span>${dayCalories}</span> kcal</span>
        </div>
        <div class="day-macro-badges">
          <span class="macro-badge p-badge">P: ${dayProtein}g</span>
          <span class="macro-badge c-badge">C: ${dayCarbs}g</span>
          <span class="macro-badge f-badge">F: ${dayFat}g</span>
        </div>
      </div>
      <div class="planner-day-meals">
        <!-- Meal Slots will be populated here -->
      </div>
    `;

    const mealsContainer = dayCard.querySelector('.planner-day-meals');

    slots.forEach(slot => {
      const recipeId = dayPlan[slot];
      const recipe = recipeId ? getRecipeById(recipeId) : null;
      
      const slotElement = document.createElement('div');
      slotElement.className = 'planner-meal-slot';
      
      let slotHTML = `<span class="slot-label">${slot}</span><div class="slot-content">`;
      
      if (recipe) {
        const imgUrl = recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80';
        slotHTML += `
          <div class="slot-recipe-card" data-id="${recipe.id}">
            <img class="slot-recipe-img" src="${imgUrl}" alt="${recipe.name}">
            <div class="slot-recipe-info">
              <div class="slot-recipe-name">${recipe.name}</div>
              <div class="slot-recipe-cal">${recipe.calories} kcal</div>
            </div>
            <button class="btn-remove-slot-meal" title="Remove meal" data-day="${day}" data-slot="${slot}">
              <i data-lucide="x"></i>
            </button>
          </div>
        `;
      } else {
        slotHTML += `
          <button class="btn-add-meal-slot" data-day="${day}" data-slot="${slot}">
            <i data-lucide="plus" class="icon-xs"></i> Assign Meal
          </button>
        `;
      }
      
      slotHTML += `</div>`;
      slotElement.innerHTML = slotHTML;

      // Event handlers
      if (recipe) {
        // Clicking recipe name/card opens detail modal
        slotElement.querySelector('.slot-recipe-card').addEventListener('click', (e) => {
          // If close button is clicked, don't open details modal
          if (e.target.closest('.btn-remove-slot-meal')) return;
          onRecipeClick(recipe.id);
        });
        
        // Remove meal button handler
        slotElement.querySelector('.btn-remove-slot-meal').addEventListener('click', (e) => {
          e.stopPropagation();
          onSlotClear(day, slot);
        });
      } else {
        // Add meal slot button handler
        slotElement.querySelector('.btn-add-meal-slot').addEventListener('click', () => {
          onSlotClick(day, slot);
        });
      }

      mealsContainer.appendChild(slotElement);
    });

    container.appendChild(dayCard);
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
